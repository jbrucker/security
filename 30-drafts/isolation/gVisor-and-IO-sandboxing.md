> When an application running under gVisor performs a syscall (call to Linux kernel), describe the flow of requests and responses.  Include seccomp, gVisor Sentry, Gofer, and Linux kernel syscalls.

---

The key point is that **gVisor does not normally let the application execute its I/O-related system calls directly in the host Linux kernel**. The gVisor **Sentry** implements much of the Linux syscall interface in user space, while the **Gofer** handles filesystem operations that need access to resources outside the Sentry's sandbox.

A simplified flow is:

```text
Application
    │
    │ syscall (e.g. read, write, openat)
    ▼
Linux kernel
    │
    │ seccomp
    ▼
gVisor Sentry
    │
    │ filesystem operation via Gofer
    ▼
Gofer
    │
    │ host filesystem syscall
    ▼
Linux kernel
    │
    │ actual I/O
    ▼
Host filesystem / device
```

The return path reverses this sequence.

### 1. Application makes a syscall

Suppose the application executes:

```c
read(fd, buf, 4096);
```

The application is an ordinary Linux process from its own perspective. It executes the architecture-specific syscall instruction, entering the **host Linux kernel**.

But gVisor has installed a **seccomp filter** for the application.

### 2. Linux kernel intercepts the syscall

The kernel receives the syscall, but the seccomp policy determines what happens to it.

For syscalls that gVisor wants to handle itself, seccomp uses **SECCOMP_RET_TRAP** (in the traditional ptrace-based architecture) or, in modern gVisor configurations, mechanisms including **SECCOMP_RET_USER_NOTIF** depending on the syscall and platform.

The important conceptual distinction is:

> The host kernel is being used as a controlled entry mechanism, not as the implementation of the application's Linux syscall.

The syscall is therefore redirected toward the Sentry rather than simply being executed normally by the host kernel.

### 3. Sentry handles the Linux syscall

The **Sentry** is the user-space component that provides the application with its Linux environment.

It implements Linux system-call semantics, including things such as:

* processes and threads
* virtual memory
* signals
* file descriptors
* networking
* many filesystem operations
* `/proc` and related virtual filesystem behavior

So for the application's:

```text
read(fd, buf, 4096)
```

the Sentry determines what `fd` represents in the guest environment and handles the operation according to gVisor's implementation of Linux semantics.

Importantly, the file descriptor visible to the application is generally **not simply the host file descriptor for the underlying file**. The Sentry maintains its own abstraction of the application's file-descriptor space.

### 4. Sentry communicates with the Gofer

If the operation concerns a filesystem object that is backed by the host filesystem, the Sentry may need the **Gofer**.

The Gofer is a separate user-space process responsible for accessing host filesystem resources on behalf of the Sentry.

Conceptually:

```text
Sentry
   │
   │ "read from this file at this offset"
   ▼
Gofer
```

Communication between Sentry and Gofer takes place through a restricted IPC mechanism, traditionally based around **9P** in gVisor's filesystem architecture, although gVisor has evolved its filesystem implementations and can use different mechanisms depending on configuration.

The Gofer therefore acts somewhat like a filesystem proxy.

### 5. Gofer performs the host operation

The Gofer is itself a normal Linux process, but it has been heavily sandboxed.

It eventually performs something equivalent to:

```text
read(host_fd, ...)
```

or another appropriate host filesystem operation.

This time, the syscall is intended to be executed by the **host Linux kernel**.

The kernel performs the actual operation against:

* the host filesystem,
* a mounted directory,
* a device,
* or another host resource accessible to the Gofer.

Thus there are potentially **two distinct syscall paths**:

```text
Application syscall
        │
        ▼
   Host kernel
        │
      seccomp
        │
        ▼
     Sentry
        │
      IPC
        │
        ▼
     Gofer
        │
    host syscall
        ▼
   Host kernel
        │
        ▼
 Host filesystem
```

### 6. Return path

Suppose the host filesystem returns 4096 bytes.

The return path is approximately:

```text
Host filesystem
      │
      ▼
Linux kernel
      │
      ▼
Gofer
      │
      │ data / result
      ▼
Sentry
      │
      │ copy data into application's memory
      ▼
Application
```

The Sentry converts the Gofer's result into the semantics expected by the application.

For example, if the Gofer reports:

```text
4096 bytes successfully read
```

the Sentry makes the application's `read()` return:

```c
4096
```

with the requested data appearing in the application's buffer.

---

## Why have both Sentry and Gofer?

This separation is central to gVisor's security model.

The **Sentry** is intended to implement the guest's Linux kernel interface while being itself isolated from the host as much as possible.

The **Gofer**, on the other hand, is the component that needs access to potentially sensitive host resources.

That gives roughly:

| Component   | Primary role                  | Trust boundary              |
| ----------- | ----------------------------- | --------------------------- |
| Application | Untrusted workload            | Inside sandbox              |
| Sentry      | Implements guest Linux kernel | Sandboxed user-space kernel |
| Gofer       | Host filesystem access        | More privileged than Sentry |
| Host kernel | Hardware/host OS interface    | Outside sandbox             |

The Gofer is therefore particularly important from a security perspective. A compromised Sentry should not automatically have arbitrary direct access to the host filesystem.

### One important qualification

Not **every** I/O operation necessarily goes through the Gofer.

For example, gVisor has its own implementations of networking and various virtual filesystems. Some operations can be handled entirely within the Sentry, while others use specialized host interfaces.

So the more accurate model is:

```text
                         ┌───────────────┐
                         │   Application │
                         └───────┬───────┘
                                 │ syscall
                                 ▼
                         ┌───────────────┐
                         │ Linux kernel  │
                         │  + seccomp    │
                         └───────┬───────┘
                                 │
                                 ▼
                         ┌───────────────┐
                         │    Sentry     │
                         │ guest kernel  │
                         └───┬─────┬─────┘
                             │     │
                    internally     │ filesystem IPC
                             │     ▼
                             │ ┌───────────────┐
                             │ │    Gofer      │
                             │ └───────┬───────┘
                             │         │ host syscall
                             │         ▼
                             │ ┌───────────────┐
                             │ │ Linux kernel  │
                             │ └───────┬───────┘
                             │         │
                             │         ▼
                             │  Host resources
                             │
                             └── other Sentry
                                 implementations
```

The particularly interesting aspect is that **the Linux kernel participates twice in a typical host-filesystem I/O operation**: first to enforce the syscall interception boundary between the application and Sentry, and later to perform the actual host operation requested by the Gofer.

---

## How gVisor restricts Gofer

gVisor uses both Linux namespaces and seccomp for the Gofer-to-host-kernel boundary, 
but they serve different purposes. 
There is also an important distinction between the **Sentry** and the **Gofer**.

### 1. Gofer is a separate host process

Unlike the Sentry, the Gofer is allowed to access the host filesystem. 
It therefore has to make ordinary Linux syscalls such as `openat()`, `read()`, `write()`, `statx()`, etc.

But gVisor does **not** simply give the Gofer unrestricted host access.

The Gofer is placed in an isolated environment using Linux mechanisms including:

* mount namespaces
* user namespaces
* `chroot()` / `pivot_root()`
* Linux capabilities
* seccomp-BPF

The Gofer's filesystem view is consequently restricted to the container's filesystem. ([GitHub][1])

In gVisor's Gofer, there are several independent Linux security mechanisms:

| Mechanism              | What it restricts                                                    |
| ---------------------- | -------------------------------------------------------------------- |
| **Linux capabilities** | Which privileged kernel operations the Gofer is permitted to perform |
| **seccomp-BPF**        | Which system calls the Gofer can invoke                              |
| **namespaces**         | What resources the Gofer can see/access                              |
| **cgroups**            | Resource consumption: CPU, memory, PIDs, I/O, etc.                   |

### 2. Namespaces restrict *what* the Gofer can see

Consider a Gofer servicing:

```text
/container-root/etc/passwd
```

The Gofer enters a mount namespace containing the mounts necessary for that container. It then establishes the container root and performs `pivot_root()`/`chroot()` so that its filesystem view is restricted.

Thus, if the Gofer executes:

```c
openat(AT_FDCWD, "/etc/passwd", ...);
```

the `/etc/passwd` it sees is the container's `/etc/passwd`, not necessarily the host's `/etc/passwd`.

This is a particularly important distinction:

> **The Gofer uses the host kernel's filesystem implementation, but the host kernel sees the Gofer inside an intentionally restricted namespace.**

The gVisor DirectFS documentation explicitly describes the Gofer creating a new mount namespace, setting up bind mounts, and pivoting into the container filesystem. ([gVisor][2])

### 3. Seccomp restricts *what syscalls* the Gofer can make

gVisor installs a seccomp-BPF filter specifically for the Gofer. 
The gVisor source describes the filter as defining the syscalls the Gofer is allowed 
to make and preventing prohibited syscalls if the Gofer is compromised. ([GitHub][2])


The current gVisor source describes this explicitly:

> The filter defines all syscalls the Gofer is allowed to make and installs seccomp filters to prevent prohibited syscalls if it is compromised. ([GitHub][3])

So even if an attacker manages to exploit a vulnerability in the Gofer, the resulting process is restricted to an allowlisted set of host syscalls.

The filter is conditional on configuration. For example, DirectFS, host Unix-domain sockets, CGO, and other features can require additional syscall permissions. ([GitHub][3])

### 4. Capabilities provide another restriction

The Gofer is also given a limited capability set using the Linux **capabilities** mechanism. 
Current gVisor source specifies capabilities such as:

```text
CAP_CHOWN
CAP_DAC_OVERRIDE
CAP_DAC_READ_SEARCH
CAP_FOWNER
CAP_FSETID
CAP_SYS_CHROOT
```

rather than unrestricted capabilities. ([GitHub][1])

So the boundary is more accurately:

```text
                    gVisor sandbox
                         │
                    ┌────┴────┐
                    │  Gofer  │
                    └────┬────┘
                         │
              ┌──────────┼──────────┐
              │          │          │
          namespace   seccomp   capabilities
              │          │          │
              └──────────┼──────────┘
                         │
                         ▼
                  Host Linux kernel
                         │
                         ▼
                  Host filesystem
```

The three mechanisms defend against different classes of escape.

| Mechanism             | Main purpose                               |
| --------------------- | ------------------------------------------ |
| **Mount namespace**   | Restricts filesystem tree visible to Gofer |
| **User namespace**    | Isolates UID/GID and capabilities          |
| **pivot_root/chroot** | Establishes restricted filesystem root     |
| **Capabilities**      | Restricts privileged kernel operations     |
| **seccomp-BPF**       | Restricts host syscalls available to Gofer |




### 5. Gover's privileges differs from the Sentry

The **Sentry is much more restricted than the Gofer**. 
The Sentry normally operates in an **empty mount namespace** and has **no direct access** to the container filesystem. The Gofer provides that access. ([gVisor][4])

With traditional Gofer filesystem access:

```text
Application
     │
     │ guest syscall
     ▼
   Sentry
     │
     │ IPC / 9P
     ▼
   Gofer
     │
     │ real Linux syscall
     ▼
Host kernel
     │
     ▼
filesystem
```

With **DirectFS**, however, the Gofer can donate file descriptors for filesystem mount points to the Sentry. The Sentry can then perform file-descriptor-based operations such as `openat()` directly. Even in that mode, the Sentry's mount namespace remains empty and the exposed filesystem is constrained by the donated descriptors and namespace setup. ([gVisor][5])

So there isn't a single "Gofer interface" architecture anymore: **the exact path depends on whether DirectFS is enabled**.

The fundamental security principle remains the same: **gVisor uses the host kernel's namespaces, capabilities, and seccomp as defense-in-depth around its own Sentry/Gofer components, rather than relying on those mechanisms as the primary container isolation mechanism.** ([GitHub][6])



### 6. cgroups for Resource Limits on the Container

Sentry and Gofer restrict what resources an app can see and what privileges it can use.  Sentry and Gofer have individual restrictions.

**Cgroups** (another built-in Linux process control mechanism) are principally about resource control.**  
gVisor applies limits to the entire container where the guest application runs.

gVisor's `runsc` creates host cgroups for containers to impose limits such as:

* CPU use
* memory
* number of processes
* CPU affinity
* memory/NUMA placement
* some I/O-related accounting/limits



To summarize, **gVisor itself uses cgroups as part of its overall sandbox/container setup**, 
and the Sentry and Gofer are subject to those cgroup resource controls. 
But cgroups are not what prevent the Gofer from, for example, making a privileged kernel operation. 
That's the job of capabilities, namespaces, and seccomp. ([GitHub][8])


[1]: https://github.com/google/gvisor/blob/master/runsc/cmd/gofer.go?utm_source=chatgpt.com "gvisor/runsc/cmd/gofer.go at master · google/gvisor · GitHub"
[2]: https://gvisor.dev/blog/2023/06/27/directfs/?utm_source=chatgpt.com "Faster filesystem access with Directfs - gVisor"
[3]: https://github.com/google/gvisor/blob/master/runsc/fsgofer/filter/filter.go?utm_source=chatgpt.com "gvisor/runsc/fsgofer/filter/filter.go at master · google/gvisor · GitHub"
[4]: https://gvisor.dev/docs/architecture_guide/security/?utm_source=chatgpt.com "Security Model - gVisor"
[5]: https://gvisor.dev/docs/user_guide/filesystem/?utm_source=chatgpt.com "Filesystem - gVisor"
[6]: https://github.com/google/gvisor/blob/master/g3doc/architecture_guide/intro_to_gvisor.md?utm_source=chatgpt.com "gvisor/g3doc/architecture_guide/intro_to_gvisor.md at master · google/gvisor · GitHub"
[7]: https://gvisor.dev/docs/user_guide/systemd/?utm_source=chatgpt.com "Systemd cgroup driver - gVisor"
[8]: https://github.com/google/gvisor/blob/master/g3doc/architecture_guide/intro_to_gvisor.md?utm_source=chatgpt.com "gvisor/g3doc/architecture_guide/intro_to_gvisor.md at master · google/gvisor · GitHub"
