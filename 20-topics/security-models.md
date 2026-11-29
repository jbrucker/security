## Multi-Level Security

Bell LaPadula model (BLP): a systems with subjects and objects at 
different security levels should have these properties for security: 
- **no read-up** a subject cannot read a file at a higher security level than his
- **no write-down** a subject cannot write to a file at a lower security level than his

Missing from BLP:

- how to handle file creation and deleton
- suppose a person is assigned to "scrub" a secure document for release to a lower security level, such as redacting some content. BLP does not cover this.

## Domain and Type Enforcement

Subjects are assigned to *domains* and objects to *types*.
The allowed actions are defined as matrices of
- domain-domain interactions
- domain-type interactions

This model is used in SELinux. Android uses SELinux but simplifies it by assigning both subjects and objects to types.  Each process has a security ID.

## SELinux

SELinux is a framework built-in to the Linux kernel.
Its purpose is to limit the damage a malicious (or compromised or erroneous) 
process can do.

SELinux defines restrictions for what resources a process can access
and what operations it can perform.  It uses its own restrictions in 
addition to the Linux permissions.  Even root cannot override limits
defined by SELinux rules.
You can restrict:
- files, sockets, and network interfaces a process can access
- limit inter-process communication
- limit which network interface and port(s) a process can access
- the scope of files it can read, even if it has Linux permission to read other files

## AppArmor

AppArmor restricts what individual programs can do. 
It defines a "security profile" for what files, capabilities, network operations, 
and other resources it can access.  These are mandatory access controls (MAC).

Example of capabilities:
- restrict privilege escalation

"other resources":
- restrict app's ability to interact with other processes or system resources

Its defined for individual programs (though the same profile can be applied to many apps by an "include" operation), not for subjects.
Ubuntu Linux uses AppArmor instead of SELinux.

Example use:
```shell
#  Check if service is running
systemctl status apparmor

#  Status and inspect profiles (requires `apparmor-utils` package)
sudo aa-status

#  List the profiles
ls /etc/apparmor.d/
```

Modes of operation:
- **enforce** enforce profile
- **complain** log operations that violate profile, but don't block them
- **prompt** ask what to do when a disallowed operation is attempted
- **kill** kill process on any violations

```shell
# Put a profile in complain mode
sudo aa-complain /usr/bin/firefox

# Put a profile in enforce mode
sudo aa-enforce /usr/bin/firefox
```

Commands to view AppArmor log messages:
```shell
sudo journalctl -k | grep -i apparmor

sudo dmesg | grep -i apparmor
```



