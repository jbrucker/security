---
title: Introduction to Security
---

## What is Computer Security?

> Measures and controls that ensure confidentiality, integrity, and availability of information system assets including hardware, software, firmware, and information being processed, stored, and communicated.

[NIST glossary][] doesn't clearly define it.

[nist-glossary]: https://csrc.nist.gov/glossary

> Computer security refers to the protection of computer systems, networks, and data from unauthorized access, misuse, or damage. With the rapid growth of internet technologies, systems have become more vulnerable to cyber threats such as hacking, malware, and data breaches.


## Systematic Approach to Security

You need to start with:

- **Goal**: what the system is trying to achieve
   Security Goals are broadly:
   - Confidentiality: only authorized parties can access information. "Information" includes data and knowledge that an event or transaction occurred.
   - Integrity: data or system cannot be modified without authorization.
   - Availability: system can function even in the presence of an adversary

Then, to build a dependable system you need ([Anderson][Anderson], section 1.2):

- **Policy**: rules to achieve your goal(s)
    - May include *human components* such as "do not share your password with anyone"
- **Mechanism**: tools, software & hardware used to implement your policy
    - Examples: encryption, user accounts, passwords, OS enforced file access control, hardware enforced permissions
- **Assurances**:

- **Incentive**:

src: Ross, section 1.2


To discover a good policy and mechanisms, first define the **Threat Model**.

## Threat Model

A Threat Model specifies
- what needs to be protected
- who or what may attack it
- what the attacker is trying to achieve, e.g. steal information, destroy data, ransom
- how the attacker could exploit the system. Security weaknesses & design choices that may be exploited.
- what attacks are *out of scope*
- measures to implement in order to reduce risk

Insight from MIT: 
> Use a layered approach to security.
> In a layered approach to security, "*a mechanism at one layer can be a policy of the next layer down*".


