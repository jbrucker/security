---
title: Threat Model
order: 2
---

A **threat model** specifies what threats (attacks) a system must withstand and how to implement them.It includes

- the goal, including what needs to be protected
- who or what may attack it
- attacker's goal: what the attacker is trying to achieve, e.g. steal information, destroy data, ransom, disable service
- attacker's capabilities: how the attacker could exploit the system. Security weaknesses & design choices that may be exploited.
- what threats are *out of scope*
- measures to implement to prevent or thwart attacks and reduce risk

There is overlap between a *security model* and a *threat model*, but their purpose is different.

A **threat model** focuses on the threats (attacks) a system must withstand
A **security model** focuses on the desired level of security, policies, mechanisms, and assurances.


| Aspect          | Security Model                           | Threat Model                                                         |
| --------------- | ---------------------------------------- | -------------------------------------------------------------------- |
| Refers to       | Assets to be protected                   | Assets to be protected                                               |
| Primary Concern | What security requirements are expected? | What failures or attacks may occur?                                  |
| Perspective     | How security*should* work (defensive)    | How security could fail (adversarial)                                |
| Content         | Goals, policies, mechanisms, auditing    | Adversary capabilities, attack surface, threats, alerts, mitigations |
| Nature          | Somewhat formal, well documented, stable | Informal, continually evolving, dynamic                              |
| Failure         | Policy or scope is wrong or incomplete   | Attacker overcomes migitations; unforeseen attack vector             |

> [!NOTE] A 4-question approach to threat modeling is:
>
> - **Describe**: What are we building?
> - **Threats**: What might go wrong?
> - **Mitigation**: What are we going to do about it?
> - **Evaluate**: Did we do a good enough job? (*analysis and review*)

### Threats

> [!NOTE] Threat
> A **threat** is any undesired event.  *Not only malicious attacks.*

Threat is any potential cause of harm to an asset or the system,
including hackers, malware, theft by insiders, denial-of-service attacks, or failures.

Non-malicious threats are:

- hardware failures
- fire, flood, earthquake
- power outage
- network outage
- human error

### Parts of a Threat Model

- **Goal**
- **Assets to Protect**: Information, services, infrastructure, credentials
- **Threat actors and their capabilities**: Criminals, insiders, competitors, nation-state actors
- **Attack surfaces**: Network interfaces, applications, APIs, physical access
- **Vulnerabilities**: Weaknesses that could be exploited
- **Attack scenarios**: Ways an attacker might compromise the system
- **Mitigations**: Measures to reduce the likelihood or impact of attacks

---

### Threats, Vulnerabilities, and Risk

**Threats** are anything that may compromize the system, even non-malicious.

- Ransomware attack that encrypts data and demands a payment
- DDoS attack to make system unassessible
- Hardware failures, such as disk failure
- Power or communication failure

**Vulnerability** is a weakness that allows a threat to be exploited.

- Software bugs
- Weak authentication
- Social engineering
- Weak configuration or mis-configuration

**Risks** the likelihood and impact of successfully exploiting a vulnerability.*Impact* includes loss of money, loss of property, business interruption, damage to equipment, and others.

- Theft of bank's customer data has a *severe impact*. 1) Legal penalties, 2) Loss of customers, 3) Loss of reputation, 4) possible business interruption.
- Theft of data from your PC probably has not much *impact*.
  - A serious impact would be if hacker could decrypt your password manager data, passkey data, or access crypto-currency wallet.

---

## Threat Modeling Frameworks, Tools, and Knowledge Base

Some of the most popular ones and their primary use:


| Name         | Description                                                              | Purpose                                           |
| ------------ | ------------------------------------------------------------------------ | ------------------------------------------------- |
| STRIDE       | Threat identification framework                                          | Identify & categorize potential security threats  |
| PASTA        | Risk-based threat-modeling                                               | Structures the overall process of threat analysis |
| Attack Trees | Threat analysis technique                                                | Explore possible attack paths in detail           |
| LINDDUN      | Privacy threat modeling framework                                        | Identify and analyze privacy threats              |
| MITRE ATT&CK | Knowledge base of observed tactics and techniquesknown adversary behavio | Aid the discovery of threats and vulnerabilities  |

Other models are *Cyber kill chain* and *Unified kill chain* to understand threat lifecycles, and *DREAD* for risk analysis.

## STRIDE

STRIDE is a framework for identifying security threats by considering six categories of possible security violations. It was created by Microsoft.

The acronym represents:


| Category                    | Meaning                                                                 | Security property affected |
| --------------------------- | ----------------------------------------------------------------------- | -------------------------- |
| S — Spoofing               | Impersonating another user or system                                    | Authentication             |
| T — Tampering              | Unauthorized modification of data                                       | Integrity                  |
| R — Repudiation            | Denying an action without adequate evidence to establish responsibility | Accountability             |
| I — Information Disclosure | Exposing information to unauthorized parties                            | Confidentiality            |
| D — Denial of Service      | Preventing legitimate use of a service                                  | Availability               |
| E — Elevation of Privilege | Obtaining unauthorized privileges                                       | Authorization              |

Typically, you first create a representation of the system.  A **Data Flow Diagram** (DFD) is useful for information systems, including apps.  Show:

- Processes
- Data stores
- Data flows
- External entities
- Trust boundary

Then examine the elements and ask whether/how each of the six STRIDE categories could apply.

Example: a web application communicating with a database:

- Could someone impersonate the application when connecting to the database? (Spoofing)
- Could someone modify data in transit? (Tampering)
- Could a user deny having performed a transaction? (Repudiation)
- Could unauthorized users retrieve database records? (Information Disclosure)
- Could an attacker exhaust database connections? (Denial of Service)
- Could an ordinary user obtain database administrator privileges? (Elevation of Privilege)
- Could a user cause a *race condition* or overlapping transactions that allow him to overwithdraw or corrupt the database? (*No STRIDE category for this.*)

STRIDE reminds the analysist to consider many different classes of threats.

Sources: [Microsoft — Secure by Design][microsoft-secure-design]; [OWASP — Threat Modeling Cheat Sheet][owasp-threat-model]

## Process for Attack Simulation and Threat Analysis (PASTA)

PASTA is a risk-centric, attacker-oriented threat-modeling methodology (or *process*).

Its purpose is to connect technical threats and attack scenarios with the "business" consequences of a successful attack.

PASTA provides a seven-stage process for conducting the analysis:


| Stage | Name                      | Main activity                                                                          |
| :---: | ------------------------- | -------------------------------------------------------------------------------------- |
|   1   | Define Objectives         | Establish "business" objectives, security requirements and risk considerations.        |
|   2   | Define Technical Scope    | Identify the system components, technologies, infrastructure, and interfaces.          |
|   3   | Application Decomposition | Map architecture, data flows, assets, entry points, and trust boundaries.              |
|   4   | Threat Analysis           | Identify relevant threat actors, their motivations and capabilities.                   |
|   5   | Vulnerability Analysis    | Identify weaknesses and vulnerabilities that could be exploited.                       |
|   6   | Attack Modeling           | Develop attack scenarios and paths that could achieve an attacker's objectives.        |
|   7   | Risk and Impact Analysis  | Evaluate the likelihood and business impact of attacks and prioritize countermeasures. |

The stages build upon one another.

For example, consider an online banking application:

1. Business Objectives: protecting customer funds and personal information.
2. Technical Scope: the banking application, database, authentication service, payment interfaces.
3. Application Decomposition: Map the interactions between these components.
4. Threat Analysis: external criminals seeking money; one employee stealing or embezzling; group of employees conspiring to steal; state actor wishing to steal by outbound wire of funds.
5. Identify vulnerabilities: in authentication, authorization, transaction processing, auditing logs, bypass of activity monitoring software.
6. Attack Model: how an attacker could exploit these weaknesses to transfer money or perform fraudulent customer activity.
7. Impact:  Evaluate the financial and reputational consequences, prioritize mitigations.

PASTA helps an organization understand not only whether a technical threat exists, but also whether it is a significant business risk.

Sources:

- [GitLab — Threat Modeling and PASTA](https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/)
- [PASTA stages and threat-modeling techniques](https://publications.lib.chalmers.se/records/fulltext/247979/247979.pdf#page=58)
- [PASTA stages explained on GitLab](https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/#pasta-stages).

Video:

- Threat Modeling with PASTA [https://www.youtube.com/watch?v=hHIgW8ZUi4A](https://www.youtube.com/watch?v=hHIgW8ZUi4A), OWASP seminar
- PASTA for Cybersecurity (OWASP 2020) [https://www.youtube.com/watch?v=8k-I3vn8C2A](https://www.youtube.com/watch?v=8k-I3vn8C2A)
- Threat Modeling Toolkit [https://www.youtube.com/watch?v=KGy_KCRUGd4](https://www.youtube.com/watch?v=KGy_KCRUGd4)

https://gitlab.com/gitlab-com/gl-security/security-research/gitlab-standalone-instance

## How GitLab Does Threat Modeling

GitLab is making Agentic Threat Modeling the standard for their own use.  They have developed their own "Threat Model Agent" based on an "evidence-based PASTA"
approach, using STRIDE for threat categories.  GitLab is focused on threats to software and GitLab installations (the Assets), so their approach may not
apply to threat modeling involving physical assets.

Github has published a "[Threat Model How To][gitlab-threat-model-howto]" to help beginners.

Required inputs to the Threat Model Agent are:

- technical documentation
- application decomposition
- use cases
- external entrypoints
- trust levels
- data flow diagram
- all previous security issues (if any) affecting the application

Example: [Threat Model of GitLab Installation in a Hostile Environment](https://gitlab.com/gitlab-com/gl-security/security-research/gitlab-standalone-instance/-/blob/master/threat-modeling-assessment.md) for a [Blackhole GitLab Installation](https://gitlab.com/gitlab-com/gl-security/security-research/gitlab-standalone-instance).

[Gitlab][gitlab-threat-model] has a good explanation of the differences and why they prefer PASTA for threat modeling of software installations.

## MITRE ATT&CK Knowledge Base

Adversary behavior knowledge base

**Origin:** MITRE Corporation.

ATT&CK stands for *Adversarial Tactics, Techniques, and Common Knowledge*.

This is fundamentally different from the preceding four examples.

MITRE ATT&CK is a knowledge base that systematically documents adversary behavior based on real-world observations. It is not, in itself, a threat-modeling methodology.

It organizes information into several levels:

- **Tactics:** Why an attacker performs an action — the attacker's objective.
- **Techniques:** How an attacker achieves that objective.
- **Sub-techniques:** More specific descriptions of techniques.
- **Procedures:** Specific implementations of techniques observed in actual attacks.

For example:

**Example: Credential Access**

An adversary wants to obtain credentials.

**Tactic**

Credential Access

**Technique**

OS Credential Dumping

**Sub-technique**

LSASS Memory

**Procedure**

A particular observed implementation used by an adversary to obtain credentials from LSASS memory.

ATT&CK contains extensive information about:

- Adversary tactics and techniques.
- Observed attack behavior.
- Threat groups and their activities.
- Software and tools used by adversaries.
- Detection strategies and defensive mitigations.

**How it is used**

ATT&CK is useful for understanding realistic adversary behavior and applying that knowledge to defensive security activities.

For example:

- Developing detection rules.
- Evaluating security monitoring coverage.
- Conducting adversary emulation exercises.
- Understanding the behavior of known threat groups.
- Identifying potential attack scenarios when developing a threat model.

It can therefore support threat modeling, but it does not prescribe a complete process for identifying, assessing and managing threats.

MITRE explicitly describes ATT&CK as a knowledge base that provides a foundation for developing specific threat models and methodologies.

Sources: [MITRE — Getting Started with ATT&CK](https://attack.mitre.org/resources/enterprise-introduction/); [MITRE — ATT&CK FAQ](https://attack.mitre.org/resources/faq/).

## **Recommended Reading**

1. [GitLab Threat Modeling][gitLab-threat-modeling] — how GitLab uses Agentic threat modeling and a comparison of frameworks. GitLab prefers PASTA. Their threat modeling is specific for software.
2. [OWASP Threat Modeling Cheat Sheet][owasp-threat-model] — introduction to the threat-modeling process and techniques. One of several OWASP docs on Threat Modeling.
3. [Microsoft Secure by Design][microsoft-secure-design] — practical explanation of STRIDE, which Microsoft invented.
4. [LINDDUN official website][LINDDUN] — privacy threat categories and examples.
5. [MITRE ATT&CK Getting Started][MITRE-ATT&CK] — Knowledge base on known attacks, extensively categorized. This is a great resource for identifying threats, vulnerabilities, and mitigations.

]gitlab-threat-model-howto]: https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/howto/
[LINDDUN]: https://linddun.org/threat-types/
[MITRE-ATT&CK]: https://attack.mitre.org/resources/enterprise-introduction/

---

## Other Tools Not Covered

### Attack Trees

Attack Trees are a graphical technique for analyzing how an attacker might achieve a particular objective.

The central idea is to start with an attacker's goal and progressively decompose it into smaller goals or actions that could achieve it.

The root of the tree represents the attacker's overall objective, with branches for alternative ways of achieving that objective.

Reference: Bruce Schneier, [Attack Trees (1999)](https://www.schneier.com/academic/archives/1999/12/attack_trees.html?trk=article-ssr-frontend-pulse_little-text-block\&utm_source=chatgpt.com).

### LINDDUN

LINDDUN is specifically concerned with identifying threats to privacy (rather than, say, information security),  based on academic research.

It defines these categories of threats to privacy:


| Category                               | Meaning                                                                                                 |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| L — Linking                           | Associating different pieces of data or activities with the same individual.                            |
| I — Identifying                       | Discovering the identity of an individual from available information.                                   |
| N — Non-repudiation                   | Being able to attribute an action or claim to an individual.                                            |
| D — Detecting                         | Discovering an individual's involvement or activity through observation.                                |
| D — Data Disclosure                   | Excessive collection, storage, processing or sharing of personal information.                           |
| U — Unawareness and Unintervenability | Failing to inform individuals or give them adequate control over the processing of their personal data. |
| N — Non-compliance                    | Failing to comply with privacy requirements, legislation or appropriate data-management practices.      |

LINDDUN is sometimes used with STRIDE. For example, a system might have adequate authentication, authorization and encryption while still collecting excessive personal information or allowing users to be tracked across different services.

This makes LINDDUN useful for designing systems that process personal information.

References: [LINDDUN — Privacy Threat Types](https://linddun.org/threat-types/); [OWASP — LINDDUN GO](https://devguide.owasp.org/en/04-design/01-threat-modeling/05-linddun-go/).

[owasp-threat-model]: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
[microsoft-secure-design]: https://www.microsoft.com/en-us/securityengineering/sdl/practices/secure-by-design
[gitLab-threat-modeling]: https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/
