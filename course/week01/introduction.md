---
title: Intro to Security and Security Models
order: 1
---

## What is Computer Security?

> Measures and controls that ensure confidentiality, integrity, and availability of information system assets including hardware, software, firmware, and information being processed, stored, and communicated. [*even in the presence of an adversary*.]

The [NIST glossary][nist-glossary] defines "security" as:

> A condition that results from the establishment and maintenance of protective measures that enable an enterprise to perform critical functions despite threats to its use of information systems. Protective measures may involve a combination of deterrence, avoidance, prevention, detection, recovery, and correction that should form part of the enterprise's risk management approach.

[nist-glossary]: https://csrc.nist.gov/glossary

## Security Model

A *computer system security model* is a [conceptual] framework
to understand, implement, and evaluate the security of a system.

A useful security model answers these questions:

1. What needs to be protected? (Assets)
2. Against whom or what? (Threats and Adversaries)
3. What weaknesses allow a threat to be exploited? (Vulnerabilities)
    - Also called *Attack Vectors*
4. What properties should be maintained? (security goals)
5. What policies and mechanisms enforce them? (policy and controls)

**Vulnerabilities** - weaknesses that may allow a threat to be exploited

**Security Controls** - measures and policies to avoid and detect the threats

### Assets

Information, data, and physical assets. *Reputation* is an asset, too.

### Threats, Vulnerabilities, and Risk

**Threats** are anything that may compromize the system, even non-malicious.  

- Ransomware attack that encrypts data and demands a payment
- DoS attack to make system unassessible
- Hardware failures, such as disk failure
- Power or communication failure

**Vulnerability** is any weakness that allows a threat to be exploited.

- Software bugs
- Weak authentication
- Social engineering
- Weak configuration or mis-configuration

**Risks** the likelihood and impact of successfully exploiting a vulnerability.  
*Impact* includes loss of money, loss of property, business interruption, damage to equipment, and others.

- Theft of bank's customer data has a *severe impact*. 1) Legal penalties, 2) Loss of customers, 3) Loss of reputation, 4) possible business interruption.
- Theft of data from your PC probably has not much *impact*.
    - A serious impact would be if hacker could decrypt your password manager data, passkey data, or access crypto-currency wallet.

### Security Goals and the CIA Model

Many *security goals* relate to one of these:

*Confidentiality* -

*Integrity* -

*Availability* and *Accessibility* -

### Security Policy

> [!NOTE] **What is a Security Policy?**
>
> Security policy is a definition of the properties of a secure system.  It defines the constraints on behavior of its members and constraints imposed on adversaries (mechanisms). For systems, the security policy addresses constraints on functions and flow among them, constraints on access by external systems and adversaries including programs and access to data by people. [Wikipedia]

According to Ross Anderson:

> "*A *security policy* is a document that clearly expresses what the prtection mechanisms are to achieve".

A security policy defines what actions, behavior, or states are allowed.

It is *implemented* by security **mechanisms**.

Example: For a Google Classroom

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

### Security Controls (Mechanisms)

Policies, mechanisms, and procedures to **prevent**, **detect**, or **respond** to a security incident.

They can be classified by function:

| Type        | Definition       | Example
|-------------|------------------|---------------------------------
| Preventive  | stop a threat from working  | Access control, firewall for network
| Detection   | notice a security violation is occurring or occurred | IDS, log monitoring & alerts
| Corrective  | limit damage & restore a secure state | redundant servers with failover, patch software
| Deterrence  | discourage an attempt to compromize security | Legal penalty

### Exercise on Security Mechanisms

>
> You want to make your PC secure against these **threats**: hacking, loss of data, and theft of the computer.
>
> Specify one **security mechanism** from each of the above categories (Prevention, Detection, Corrective, Deterrence).

## A Systematic Approach to Security

Ross Anderson, professor and security expert, recommends this approach. [Anderson, section 1.2][anderson]

Start with:

- **Goal**: what the system is trying to achieve
   Security Goals are broadly:
    - Confidentiality: only authorized parties can access information. "Information" includes the knowledge that an event or transaction occurred.
    - Integrity: data or system cannot be modified without authorization.
    - Availability: system can function even in the presence of an adversary

Then, to build a dependable system you need:

- **Security Policy**: rules and practices to achieve security goal(s)
    - May include *human components* such as "do not share or disclose passwords"
    - Rules cover information assets and, increasingly, physical assets
  
- **Mechanisms**: tools, software, hardware, training, etc., used to implement your policy
    - Examples: encryption, access controls (based on user accounts or roles), passwords, hardware enforced permissions
    - Security awareness, training, and testing of personnel
        - Have you heard of [Hoxhunt](https://hoxhunt.com)?
  
- **Incentive**:
    - the motive that people guarding and maintaining the system have to do their job properly; and the motive that the attackers have to try to defeat your policy.
    - Hacker's motive: money or idealogical reason to disrupt service
    - Employee motive: avoid lose of their job or peers' disapproval as result of a hack

- **Assurances**:  how reliable are the mechanisms you apply? Evidence that the mechanisms are working and policy is being followed.
    - Passwords for authentication has *low assurance*. 2FA or Passkeys is *higher*, but assumes a trusted device and no sharing.
    - UPS with automatica voltage regulation (AVR) offers *high assurance* against power outage, as long as outage is not too long.

To discover a good policy and mechanisms, first define the [Threat Model](./threat-model.md)

## Putting a Security Model into Practice

1. Identify the assets that need protection.
2. Identify potential threats to those assets.
3. Identify vulnerabilities that could be exploited or occur spontaneously.
4. Assess the likelihood and consequences of successful attack or exploit.
5. Select appropriate security controls.
6. Evaluate whether the controls adequately protect the assets.
7. Monitor the system and reassess its security periodically.

This process is ongoing. New vulnerabilities, threats, and changes in system
requirements are inevitable.

[anderson]:
