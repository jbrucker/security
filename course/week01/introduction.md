---
title: Introduction to Security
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
3. What weaknesses or attack vectors allow a threat to be exploited? (Vulnerabilities)
4. What properties should be maintained? (security goals)
5. What policies and mechanisms enforce them? (policies and controls)



**Vulnerabilities** - weaknesses that may allow a threat to be exploited

**Security Controls** - measures and policies to avoid and detect the threats

**Security Objectives** - the security goals. Often categorized into C.I.A.

## Assets

May be information, data, or physical assets. *Reputation* is an asset, too.

## Threats, Vulnerabilities, and Risk

**Threats** are anything that may compromize the system, even non-malicious.  Hardware failures, power or communication failure are threats.

**Vulnerability** is any weakness that allows a threat to be exploited. Software bugs, weak authentication, social engineering, weak or mis-configuration.

**Risks** the likelihood and impact of successfully exploiting a vulnerability.  
*Impacts* include loss of money, loss of property, business interruption, damage to equipment, and others.

## Threat Model

Covered separately: [Threat Model](./threat-model.md)

*Threats Are Not Just Malicious Attacks*.

Threat is any cause of harm to an asset or the system,
including hackers, malware, theft by insiders, denial-of-service attacks.

As well as: 

- hardware failures
- fire, flood, other natural disaster 
- power outage 
- network outage
- human error

## Security Goals and the CIA Model

The 

*Confidentiality*

*Integrity*

*Availability* and *Accessibility*


## Security Policy 

> [!NOTE] What is Policy?
>
> Policy is a [deliberate] set of guidelines to guide decisions and achieve rational outcomes. A policy is a statement of intent and is implemented as a procedure or protocol. [Wikipedia]

According to Ross Anderson:

> "*A *security policy* is a document that expresses clearly and concisely what the prtectoin mechanisms are to achieve".

- Driven by: threats (threat model)
- Affects: design & implrementation of security mechanisms

Example: a statement about which users may access which data.

Exercise: 1. what is the threat model. 2. what are the security mechanisms for this policy.


## Security Controls

Policies, mechanisms, and procedures to **prevent**, **detect**, or **respond** to a security incident.

They can be classified by function:

- Preventive: stop an attack from working
- Detection: identify a security violation
- Corrective: correct a security problem and restore normal operation
- Deterrent: discourage an attempt to compromize security

Examples for a single computer:

- preventive: apply patches regularly and automatically
- preventive: do not run any network services (web server, ssh daemon, ...)
   - use "*Shields Up*" or scan with `nmap` to detect open ports
   - command line: (TBA, I use `ifconfig -n -a --tcp`)
- preventive: access control. Your login should not be part of Admin group. You should have a strong password and limit allowed retries.
- preventive: run your computer's built-in hardware diagnostics. On some machines, you can get to this at boot time by pressing `F12`.
- preventive: run surface analysis on your hard drive or SSD (`smartmontools` or GSmartControl)
- preventive: perform regular disk backups.  You should have at least 2 backups and not stored in the same place.
- preventive: use disk encryption, use file encryption for sensitive files
- preventive: use a UPS if power is unreliable
- detective: run a virus scan; use real-time malware detection with alerting
- detective: SIEM tools for Linux monitor logs and events, changes to critical files, and can issue alerts
- corrective: use anti-virus to remove malware (not guaranteed), use SpinRite to repair a disk
- deterrent: computer shuts down after 5 failed password attempts


## EXERCISE

Context:  a **home network** consists of a router connected to your ISP and devices on the home network, mostly using wifi.  The home network includes a smart TV, A/C controlled from a Smartphone, CCTV cameras that can be viewed and controlled from a smartphone, as well as laptops and smartphones.

1. Identify **assets**

2. Identify **threats** including non-malicious threats

3. Describe your **security objectives**

4. Describe **security controls**

   - preventive
   - detective
   - corrective
   - deterrent


## A Systematic Approach to Security

Ross Anderson, professor and security expert, recommends this approach. [Anderson, section 1.2][anderson]

Start with:

-  **Goal**: what the system is trying to achieve
   Security Goals are broadly:
   - Confidentiality: only authorized parties can access information. "Information" includes data and knowledge that an event or transaction occurred.
   - Integrity: data or system cannot be modified without authorization.
   - Availability: system can function even in the presence of an adversary

Then, to build a dependable system you need:

-  **Security Policy**: rules and practices to achieve security goal(s)
   - May include *human components* such as "do not share or disclose passwords"
   - Rules cover information assets and, increasingly, physical assets

- **Mechanism**: tools, software, hardware, training, etc., used to implement your policy
    - Examples: encryption, access controls (based on user accounts or roles), passwords, hardware enforced permissions
    - Security awareness, training, and testing of personnel
       - Have you heard of [Hoxhunt](https://hoxhunt.com)?

- **Incentive**:
   the motive that people guarding and maintaining the system have to do their job properly; and the motive that the attackers have to try to defeat your policy.

- **Assurances**:  how reliable are the mechanisms you apply? As well as evidence that the mechanisms are working and policy is being followed.

To discover a good policy and mechanisms, first define the [Threat Model](./threat-model.md)

