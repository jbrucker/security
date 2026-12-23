---
title: Intro to Security and Security Models
order: 1
---

## What is Computer Security?

> Measures and controls that ensure confidentiality, integrity, and availability of information system assets including hardware, software, firmware, and information being processed, stored, and communicated. [*even in the presence of an adversary*.]

The [NIST glossary][nist-glossary] defines "security" as:

> A condition that results from the establishment and maintenance of protective measures that enable an enterprise to perform critical functions despite threats to its use of information systems. Protective measures may involve a combination of deterrence, avoidance, prevention, detection, recovery, and correction that should form part of the enterprise's risk management approach.

[nist-glossary]: https://csrc.nist.gov/glossary
[sans-glossary]: https://www.sans.org/security-resources/glossary-of-terms

### Security Requirements and the CIA Model

Many *security goals* concern one of these:

**Confidentiality** - ensuring that information is disclosed only to those who are authorized to view/know it.

**Integrity** - ensuring that information is not changed, and that it is accurate and complete.

**Availability** and **Accessibility** - ensuring that the purpose (intended functionality) of the system is met and that it is *accessible* to those who need to use it.

Many businesses must comply with laws or regulations for data protection and security.  Record-keeping is often a requirement, too.  This creates 2 more categories:

*Compliance* - adhering to laws, regulations, or standards.

*Auditability* - gathering and retaining information related to the use and state of system's assets, sufficient for things such as verifying compliance or analysis of usage and behavior.

Definitions based on the [SANS Glossary][sans-glossary].

---

## Designing a Secure System

A useful security design answers these questions:

1. What needs to be protected? (Scope of the system and the assets)
2. What does it mean to be secure? (Security Goals)
3. What properties should be maintained? (security properties)
4. What policies and mechanisms enforce them?
5. How will we know security is working & the policies are being followed? (assurances, verification, validation)

### Assets

Information, data, and physical assets. *Reputation* is an asset, too.

### Security Policy and Mechanisms

> [!NOTE] **What is a Security Policy?**
>
> Security policy is a definition of the properties of a secure system.  It defines the constraints on behavior of its members and constraints on adversaries (mechanisms). For systems, the security policy addresses constraints on functions and flow among them, constraints on access by external systems and adversaries including programs and access to data by people. [Wikipedia]

A security policy defines what actions, behavior, or states are allowed.

A policy is *implemented* by security **mechanisms**.

Some examples of policies are:

- all users must authenticate themselves before they can access the network or resources
- OS software and device firmware is kept up-to-date

Some mechanisms for these policies are:

- require "strong" passwords (at least 12 chars) and 2-factor authentication
- configure computers and network devices to apply security updates automatically.  If not possible, then manually apply updates weekly.

### Example: Google Classroom

Policies:

1. Unauthenticated users cannot read anything.
2. Authenticated users who are not class members can read announcements and the weekly lesson plan, but may not comment, submit work, view student's grades, or modify the course settings.
3. Users who **are** class members have all privileges on non-class members plus they can submit work, comment, and view their own grades.
    - class members may not view other students' work or modify course settings
4. Instructors and TAs can 
    - post, edit, and delete announcements, modify the weekly schedule, manage assignments and deadlines
    - view all student work, assign and edit student grades
    - add and remove students.  Change a student's name (as shown on classroom).
5. The course owner(s) can add or remove other authenticated users as instructor or TA, provided that the other person is *not* a member of the course (a student)

Exercise: what are the *threats* to a Google Classroom?

### Different Kinds of Policies & Mechanisms

The purpose may be **prevent**, **detect**, **respond**, or **correct** a security incident.

They can be classified by function:

| Type        | Definition       | Example
|-------------|------------------|---------------------------------
| Preventive  | stop a threat from working  | Access control, firewall for network
| Detection   | notice a security violation is occurring or occurred | IDS, log monitoring & alerts
| Corrective  | limit damage & restore a secure state | redundant servers with failover, patch software
| Deterrence  | discourage attempts to compromize security | Legal penalty, time-intensive encryption

The [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework/csf-11-quick-start-guide) recommends 5 areas:

- Identify
- Protect
- Detect
- Respond
- Recover

### Exercise on Security Mechanisms

> You want to make your PC secure against the threats of **hacking**, **loss of data**, and **theft** of the computer.
>
> Specify one **security mechanism** from each of these categories (Prevention, Detection, Corrective, Deterrence) for each threat.

| Type        |  Hacking  | Data Loss   | Theft
|-------------|-----------|-------------|-------
| Preventive  |           |             |
| Detection   |           |             |
| Corrective  |           |             |
| Deterrence  |           |             |

## Ross Anderson's Systematic Approach to Security

Prof. Ross Anderson, a security expert, recommends this approach in [*Security Engineering 3E*][anderson], sect. 1.2

[anderson]: https://www.cl.cam.ac.uk/archive/rja14/book.html

Start with:

**Goal**: what the system is trying to achieve. Goals are broadly:

- Confidentiality: only authorized parties can access information. "Information" includes the knowledge that an event or transaction occurred.
- Integrity: data or system cannot be modified without authorization.
- Availability: system can function even in the presence of an adversary

To build a dependable system you then need:

**Security Policy**: rules and practices to achieve security goals

- Rules cover information assets and physical assets
- May include *human components* such as "do not share or disclose passwords"
  
**Mechanisms**: tools, software, hardware, training, etc., used to implement your policy

- Examples: encryption, access controls (based on user accounts or roles), passwords, hardware enforced permissions
- Security awareness, training, and testing of personnel --  Have you heard of [Hoxhunt](https://hoxhunt.com)?
  
**Incentives**:

- the motive that people guarding and maintaining the system have to do their job properly; and the motive that the attackers have to try to defeat your policy.
- Hacker's motive: money or idealogical reason to disrupt service
- Employee motive: avoid lose of their job or peers' disapproval as result of a hack

**Assurances** and **Verification**:  how reliable are the mechanisms you apply? How to verify that the mechanisms are working and policy is being followed?

- A password for authentication has *low assurance*. 2FA or Passkeys is *higher*, but assumes a trusted device and no sharing.
- UPS with automatic voltage regulation (AVR) offers *high assurance* against power outage.

> [Prof. Ross Anderson](https://en.wikipedia.org/wiki/Ross_J._Anderson) was a professor, researcher, and trail-blazer in the field of security engineering.  The final edition of his book [*Security Engineering*][anderson] is available free(!) from the University of Cambridge.