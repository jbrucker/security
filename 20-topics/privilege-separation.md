Video 5: Privilege Separation   Stopped at 29 min

## References

[Preventing Privilege Escalation](https://css.csail.mit.edu/6.566/2024/readings/openssh-privsep.pdf) (2003)
describes how OpenSSH implements privileged and unprivelaged components to achieve separation of privilege.
Also describes the use of *monitors* to monitor actions of the unprivileged process.

[Privilege Separation](https://deepwiki.com/openssh/openssh-portable/3.2-privilege-separation) on DeepWiki summarizes the components and has diagrams of how privileged and unprivileged components operate.

## Case Study

OpenSSH has a design goal of *privilege separation* to limit
the impact of bugs.

OpenSSH (server) needs to run as root in order to:
- listen on port 22 and accept connections
- privileged access to password (shadow) file

OpenSsh developers were also concerned about bugs in libraries
that OpenSsh uses, such as zlib or kerberos lib.

## Component-Based Design & Privelge Separation

To limit the susceptibility to errors, divide the app into
mostly isolated components and reduce the privilege of 
components when possible.

Then apply the principle of least privilege to each component.

- How to define the application's components so as to reduce their privileges?
- How to isolate components?
- How to allow necessary interaction between components?

Other considerations:

- Component-based design should not burt performance (much)
- Development effort

### How to define the application's components?

1. Identify parts that need a particular privilege and make it a component
   - privileged versus unprivileged code
   - file 
2. What parts define the attack surface? Which is most likely to be hacked?
   - Example: code that receives and processes network messages
3. What part is most likely to contain bugs?
   - Anything that uses a media codec (bug in library)
   - Deserializer`




## *Principle of Least Privelege* (PoLP)

Each component in a system should have only the privileges
that it needs to do its job, and no more.

- giving a component more privileges does not make it more functional, but it increases the component's ability to do harm if it is compromised.

## Handling an SSH Connection



The process that handles a remote connection is actually divided into 2 processes.

First, an `ssh-auth` process to handle authentication. Is is short-lived, unprivileged,
and performs a `chroot()` to an empty directory (`/var/empty` on Linux and Unix).

After the user authenticates, the parent process forks *another* child that runs `ssh-session`
that runs unprivileged and handles the user's session.
This process runs with the authenticated user's permissions and does a `chdir()` to the user's home dir.
The authenticated child never accesses `/var/empty`.

