---
title: Introduction to Security
---

## What is Computer Security?

> Measures and controls that ensure confidentiality, integrity, and availability of information system assets including hardware, software, firmware, and information being processed, stored, and communicated. [*even in the presence of an adversary*.]

The [NIST glossary][nist-glossary] defines "security" as:

> A condition that results from the establishment and maintenance of protective measures that enable an enterprise to perform its mission or critical functions despite risks posed by threats to its use of information systems. Protective measures may involve a combination of deterrence, avoidance, prevention, detection, recovery, and correction that should form part of the enterprise's risk management approach.

[nist-glossary]: https://csrc.nist.gov/glossary


## Systematic Approach to Security

You need to start with:

-  **Goal**: what the system is trying to achieve
   Security Goals are broadly:
   - Confidentiality: only authorized parties can access information. "Information" includes data and knowledge that an event or transaction occurred.
   - Integrity: data or system cannot be modified without authorization.
   - Availability: system can function even in the presence of an adversary

Then, to build a dependable system you need ([Anderson][Anderson], section 1.2):

-  **Policy**: rules and practices to achieve security goal(s)
   - May include *human components* such as "do not share or disclose passwords"
   - Rules cover information assets and, increasingly, physical assets

- **Mechanism**: tools, software, hardware, training, etc., used to implement your policy
    - Examples: encryption, access controls (based on user accounts or roles), passwords, hardware enforced permissions
    - Security awareness, training, and testing of personnel
       - Have you heard of [Hoxhunt](https://hoxhunt.com)?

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


