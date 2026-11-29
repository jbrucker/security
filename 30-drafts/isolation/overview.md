## Application Isolation

A key approach to achieving security and confidentiality is to
run an application in an isolated environment, exposing only
required services and/or interfaces.

## Isolation Boundaries

*What establishes the isolated environment and where is in enforced?*

1. **Hardware virtualization** - virtualize a complete computer.
    - VMware
    - Virtual Box
    - KVM
    - Hyper-V

2. **OS-Level isolation** the operating system provides mechanisms to isolate processes, resources, and restrict privileges. Linux excels at this:
    - capabilities restrict what a process can do
    - namespaces provide a restricted, virtualized "view" of resources.
       - filesystem namespace - what directory structure a process sees
       - network namespace - virtualized view of network
       - id namespace - user ids a process sees 
    - cgroups
    - seccomp, an enforcement mechanism

3. **Process Isolation** individual OS processes have a level of isolation provided by the OS, such as memory isolation.  On Linux, this isolation can be elevated using cgroups, namespaces, and capabilities. 
    - process-level address space (virtual memory)
    - this provides only *weak* security isolation

4. **Language Runtime Isolation** languages like Java and WebAssembly run in a virtual environment (e.g. JVM) that provides isolation and restricts resource access using a policy.


5. **Application-based Isolation** the application *itself* isolates content and restricts what content can run.
   - Web browser sandboxes and isolates sites and code running in pages
   - Browser extensions have strict restrictions on access to resources and content

## Isolation Enforcement Mechanisms

*What actually enforces the restrictions on applications and what they can see?*

- Virtual Memory
- Privilege Levels
- namespaces (Linux)
- cgroups (Linux)
- capabiities (Linux)
- seccomp (Linux)
- AppArmor
- SELinux

## Composites

| Technology           | Category                              | What it is                                                                                                                                                                                                                          |
| -------------------- | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Docker**           | Container platform                | Packages and manages applications using OS-level isolation. Typically uses Linux namespaces, cgroups, capabilities, seccomp, etc.                                                                                                   |
| **LXC**              | Container platform                  | Directly provides OS-level containers using Linux kernel isolation mechanisms, especially namespaces and cgroups.                                                                                                                   |
| **gVisor**           | Sandboxed container platform  | Provides stronger isolation for containers by inserting a user-space kernel (the Sentry) between applications and the host kernel. Uses Linux processes and mechanisms such as seccomp and namespaces to restrict the Sentry. |

| **Firecracker**      | MicroVM                           | Hardware virtualization to run a minimal guest kernel in a separate VM, optimized for strong isolation and low overhead.                                                                                                       |
| **Cloud Hypervisor** | MicroVM/VMM                       | A virtual-machine monitor using hardware virtualization. Provides VM isolation but is designed to be smaller and more cloud-oriented than traditional VMMs.                                                                         |
| **VMware**, **Hyper-V**" | VM and VMM     | Virtualize hardware. VM manager (VMM) does what? 

## Example: Docker

**Docker** is a platform for isolating applications in containers. It includes a way to define communications between containers and virtualized, restricted network and filesystem access.

Docker builds on the basic isolation mechanisms provided by Linux: namespaces, seccomp, cgroups, and capabilities, plus the hardware and OS-managed virtual address spaces for memory.

A high level view of Docker is:
             Docker
               │
        Docker Engine
               │
          containerd
               │
           OCI Runtime
         ┌─────┴───────┐
       runc         gVisor    <---- OCI Runtime
         │             │
         └─────┬───────┘
               │
        Linux kernel
```

The Open Container Initiative (OCI) defines standards for container
architectures.

Both `runc` and `gVisor` implement the **OCI Runtime Spec** for how a container is configured, created, started, stopped, and deleted. ([https://opencontainers.github.io][2])


You can also have:

```text
Docker + runc       → conventional Linux container
Docker + gVisor     → gVisor-sandboxed container
containerd + runc   → conventional Linux container (LXC)
containerd + Kata   → VM-backed container (Kata VM)
```

The OCI standard means that a *high-level container platform does not have to dictate the isolation technology*.


| Configuration                                              | Isolation boundary                         | General security                                                               |
| ---------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------ |
| Docker + runc                                              | Linux kernel                               | Good, but host-kernel vulnerabilities can potentially become container escapes |
| Docker + runc + seccomp/AppArmor/SELinux + user namespaces | Linux kernel + multiple restrictions       | Stronger                                                                       |
| Docker rootless                                            | Linux kernel + unprivileged user namespace | Stronger against host compromise                                               |
| Docker + gVisor                                            | Linux kernel + user-space kernel boundary  | Generally stronger isolation from host kernel                                  |
| Docker + Firecracker/Kata-type VM                          | Hardware virtualization                    | Strongest boundary, at greater overhead                                        |

Docker itself provides several security mechanisms by default. For example, its default seccomp profile restricts the system calls available to containers, and Docker can use AppArmor profiles. ([Docker Documentation][5]) Docker also supports **rootless mode**, in which both the Docker daemon and containers run without root privileges. ([Docker Documentation][6])


[1]: https://specs.opencontainers.org/image-spec/?utm_source=chatgpt.com "The OpenContainers Image Spec"
[2]: https://specs.opencontainers.org/runtime-spec/?utm_source=chatgpt.com "The OpenContainers Runtime Spec"
[3]: https://opencontainers.org/about/overview/?utm_source=chatgpt.com "About the Open Container Initiative - Open Container Initiative"
[4]: https://opencontainers.org/posts/blog/2025-11-04-oci-runtime-spec-v1-3/?utm_source=chatgpt.com "OCI Runtime Spec v1.3 - Open Container Initiative"
[5]: https://docs.docker.com/engine/security/seccomp/?utm_source=chatgpt.com "Seccomp security profiles for Docker | Docker Docs"
[6]: https://docs.docker.com/engine/security/rootless/?utm_source=chatgpt.com "Rootless mode | Docker Docs"



## Everything Runs in a Container

"[Everything at Google runs in containers](https://cloud.google.com/containers)"

The link describes Google services for using containers,
including a tool to migrate from VMs to containers.

