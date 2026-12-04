---
title: Threat Model
---

A **Threat Model** specifies

- what needs to be protected
- who or what may attack it
- attacker's goal: what the attacker is trying to achieve, e.g. steal information, destroy data, ransom
- attacker's capabilities: how the attacker could exploit the system. Security weaknesses & design choices that may be exploited.
- what threats are *out of scope*
- measures to implement in order to reduce risk

There is overlap between a *security model* and a *threat model*, but their purpose is different.

A **threat model** focuses on identifying the threats (attacks) the system must withstand and how to implement them.  A **security model** focuses on the desired level of security, policies, mechanisms, and assurances. 

Aspect               |  Security Model                           | Threat 
---------------------|------------------------------------------ |-----------------------------
Refers to            | Assets to be protected                    | Assets to be protected
Primary Concern      | What security requirements are expected?  | What failures or attacks may occur?
Perspective          | How security *should* work (defensive)    | How security could fail (adversarial)
Content              | Goals, policies, mechanisms, auditing     | Adversary capabilities, attack surface, threats, mitigations
Nature               | Somewhat format, well documented, stable  | Semi-formal, continually evolving, very dynamic
Failure              | Policy is wrong or incomplete             | Attacker overcomes migitations; unforeseen attack vector

### Threats

*Threats Are Not Just Malicious Attacks*.

Threat is any cause of harm to an asset or the system,
including hackers, malware, theft by insiders, denial-of-service attacks.

Other threats are:

- hardware failures
- fire, flood, other natural disaster
- power outage
- network outage
- human error

### Parts of a Threat Model

- **Assets to Protect**: Information, services, infrastructure, credentials
- **Threat actors**: Criminals, insiders, competitors, nation-state actors
- **Attack surfaces**: Network interfaces, applications, APIs, physical access
- **Vulnerabilities**: Weaknesses that could be exploited.
- **Attack scenarios**: Ways an attacker might compromise the system.
- **Mitigations**: Measures to reduce the likelihood or impact of attacks.

### Threat Modeling 


Methodologies and Techniques:

- STRIDE
- PASTA

Threat Analysis

- Attack Trees

Risk Analysis

- DREAD

Attack Lifecycles

- Cyber kill chain
- Unified kill chain

Knowledge base of attacker behavior

- MITRE ATT&CK

---

## AI Answer on Threat Modeling, with Study Recommendations

These five are all used in the context of threat modeling, but **they are not five equivalent methodologies**. They operate at different levels: some provide a structured process, some provide categories of threats, some provide a way to explore attack scenarios, and one provides a catalog of adversary behavior.

That distinction is important when studying threat modeling.

Here is a more precise classification.

# **1. STRIDE**

Threat identification framework

**Origin:** Microsoft

STRIDE is a framework for systematically identifying security threats by considering six categories of possible security violations.

The acronym represents:

| Category                   | Meaning                                                                 | Security property affected |
| -------------------------- | ----------------------------------------------------------------------- | -------------------------- |
| S — Spoofing               | Impersonating another user or system                                    | Authentication             |
| T — Tampering              | Unauthorized modification of data                                       | Integrity                  |
| R — Repudiation            | Denying an action without adequate evidence to establish responsibility | Accountability             |
| I — Information Disclosure | Exposing information to unauthorized parties                            | Confidentiality            |
| D — Denial of Service      | Preventing legitimate use of a service                                  | Availability               |
| E — Elevation of Privilege | Obtaining unauthorized privileges                                       | Authorization              |

**How it is used**

Typically, you first create a representation of the system, often a Data Flow Diagram (DFD), showing:

- Processes
- Data stores
- Data flows
- External entities
- Trust boundaries

You then examine the relevant elements and ask whether each of the six STRIDE categories could apply.

For example, consider a web application communicating with a database:

- Could someone impersonate the application when connecting to the database? (Spoofing)
- Could someone modify data in transit? (Tampering)
- Could a user deny having performed a transaction? (Repudiation)
- Could unauthorized users retrieve database records? (Information Disclosure)
- Could an attacker exhaust database connections? (Denial of Service)
- Could an ordinary user obtain database administrator privileges? (Elevation of Privilege)

STRIDE helps ensure that the analysis considers several different classes of security threats rather than concentrating on just one or two.

**Important limitation:** STRIDE is a threat-identification aid, not a complete threat-modeling process. It does not by itself establish the likelihood, business impact, or priority of identified threats.

Source: [Microsoft — Secure by Design](https://www.microsoft.com/en-us/securityengineering/sdl/practices/secure-by-design?utm_source=chatgpt.com); [OWASP — Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html?utm_source=chatgpt.com).

# **2. PASTA**

Threat-modeling methodology

**Full name:** Process for Attack Simulation and Threat Analysis.

PASTA is a risk-centric, attacker-oriented threat-modeling methodology. Its purpose is to connect technical threats and attack scenarios with the business consequences of a successful attack.

Unlike STRIDE, which provides categories for identifying threats, PASTA provides a structured seven-stage process for conducting the analysis.

## **The seven stages**

| Stage | Name                      | Main activity                                                                          |
| ----- | ------------------------- | -------------------------------------------------------------------------------------- |
| 1     | Define Objectives         | Establish business objectives, security requirements and risk considerations.          |
| 2     | Define Technical Scope    | Identify the system components, technologies, infrastructure and interfaces.           |
| 3     | Application Decomposition | Map architecture, data flows, assets, entry points and trust boundaries.               |
| 4     | Threat Analysis           | Identify relevant threat actors, their motivations and capabilities.                   |
| 5     | Vulnerability Analysis    | Identify weaknesses and vulnerabilities that could be exploited.                       |
| 6     | Attack Modeling           | Develop attack scenarios and paths that could achieve an attacker's objectives.        |
| 7     | Risk and Impact Analysis  | Evaluate the likelihood and business impact of attacks and prioritize countermeasures. |

The stages are intended to build upon one another.

For example, consider an online banking application:

1. Establish that protecting customer funds and personal information are business objectives.
2. Identify the banking application, database, authentication service and payment interfaces.
3. Map the interactions between these components.
4. Identify relevant attackers, such as financially motivated criminals.
5. Identify vulnerabilities in authentication, authorization or transaction processing.
6. Model how an attacker could exploit these weaknesses to transfer money.
7. Evaluate the potential financial and reputational consequences and prioritize mitigations.

PASTA is particularly useful when an organization wants to understand not merely whether a technical threat exists, but also whether it represents a significant business risk.

Source: [GitLab — Threat Modeling and PASTA](https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/?utm_source=chatgpt.com); [PASTA stages and threat-modeling techniques](https://publications.lib.chalmers.se/records/fulltext/247979/247979.pdf?utm_source=chatgpt.com#page=58).

# **3. Attack Trees**

Threat analysis technique

Attack Trees are a graphical technique for analyzing how an attacker might achieve a particular objective.

The central idea is to start with an attacker's goal and progressively decompose it into smaller goals or actions that could achieve it.

The root of the tree represents the attacker's overall objective. The branches represent alternative or necessary ways of achieving that objective.

Consider the goal of stealing customer information from a database:

**Root goal: Steal customer information**

OR — any one route is sufficient

**Compromise a user account**

OR

- Phishing
- Steal credentials
- Exploit weak authentication

**Exploit the application**

OR

- SQL injection
- Access-control flaw
- Exploit vulnerable component

There are two important types of relationships between nodes:

- **OR:** Any one of the child conditions is sufficient to achieve the parent goal.
- **AND:** All the child conditions must be satisfied to achieve the parent goal.

Attack trees can be extended with additional information, such as:

- Cost of carrying out an attack.
- Skills and resources required.
- Probability of success.
- Required access or privileges.
- Potential consequences.

**Important distinction:** An attack tree is not, by itself, a complete threat-modeling methodology. It is a technique for exploring and documenting attack paths. It can be used independently or as part of a larger methodology, including PASTA.

Original reference: Bruce Schneier, [Attack Trees (1999)](https://www.schneier.com/academic/archives/1999/12/attack_trees.html?trk=article-ssr-frontend-pulse_little-text-block\&utm_source=chatgpt.com).

# **4. LINDDUN**

Privacy threat-modeling framework

**Origin:** Academic research, subsequently developed into a privacy threat-modeling methodology and supporting tools.

LINDDUN is specifically concerned with identifying threats to privacy, rather than focusing exclusively on conventional information security.

Its name represents seven categories:

| Category                              | Meaning                                                                                                 |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| L — Linking                           | Associating different pieces of data or activities with the same individual.                            |
| I — Identifying                       | Discovering the identity of an individual from available information.                                   |
| N — Non-repudiation                   | Being able to attribute an action or claim to an individual.                                            |
| D — Detecting                         | Discovering an individual's involvement or activity through observation.                                |
| D — Data Disclosure                   | Excessive collection, storage, processing or sharing of personal information.                           |
| U — Unawareness and Unintervenability | Failing to inform individuals or give them adequate control over the processing of their personal data. |
| N — Non-compliance                    | Failing to comply with privacy requirements, legislation or appropriate data-management practices.      |

**How it is used**

LINDDUN provides a systematic way to examine a system from the perspective of individuals whose personal information is being processed.

For example, consider a website that collects customer information:

- Can information from different visits be linked to the same person?
- Can an apparently anonymous user be identified by combining datasets?
- Can the website reveal whether a particular person has an account?
- Does the website collect more personal information than necessary?
- Are users adequately informed about how their information is used?
- Can users exercise their rights to access or delete their information?

These questions identify privacy problems that might not be adequately covered by conventional security threat analysis.

**Relationship with STRIDE**

LINDDUN is somewhat analogous to STRIDE, but its focus is privacy rather than conventional security properties.

The two can be used together. For example, a system might have adequate authentication, authorization and encryption while still collecting excessive personal information or allowing users to be tracked across different services.

LINDDUN is therefore particularly useful when designing systems that process personal information.

Sources: [LINDDUN — Privacy Threat Types](https://linddun.org/threat-types/?utm_source=chatgpt.com); [OWASP — LINDDUN GO](https://devguide.owasp.org/en/04-design/01-threat-modeling/05-linddun-go/?utm_source=chatgpt.com).

# **5. MITRE ATT&CK**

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

Sources: [MITRE — Getting Started with ATT&CK](https://attack.mitre.org/resources/enterprise-introduction/?utm_source=chatgpt.com); [MITRE — ATT&CK FAQ](https://attack.mitre.org/resources/faq/?utm_source=chatgpt.com).

# **6. Summary and comparison**

The most useful way to distinguish these five is by their primary purpose.

| Name         | Classification                    | Primary purpose                                     |
| ------------ | --------------------------------- | --------------------------------------------------- |
| STRIDE       | Threat identification framework   | Categorize potential security threats               |
| PASTA        | Threat-modeling methodology       | Conduct a structured, risk-centric threat analysis  |
| Attack Trees | Threat analysis technique         | Explore possible attack paths to an attacker's goal |
| LINDDUN      | Privacy threat-modeling framework | Identify and analyze privacy threats                |
| MITRE ATT&CK | Adversary behavior knowledge base | Document observed adversary tactics and techniques  |

## **How they can work together**

These are not mutually exclusive approaches. In fact, combining them can be useful.

Consider a project developing a secure online banking application:

1. **PASTA** provides the overall process for conducting the threat analysis.
2. **STRIDE** helps identify conventional security threats.
3. **LINDDUN** helps identify privacy threats.
4. **Attack Trees** help investigate particular attack scenarios in detail.
5. **MITRE ATT&CK** provides information about realistic adversary behavior that can inform the analysis.

The following is a conceptual illustration, not a prescribed sequence:

**PASTA**

Overall threat-modeling process

**STRIDE**

Identify security threats

**LINDDUN**

Identify privacy threats

**MITRE ATT&CK**

Inform analysis with observed adversary behavior

**Attack Trees**

Explore attack paths

**Threat assessment and risk management**

Evaluate threats, impacts and mitigations

## **Recommended further reading**

For a learner, I would particularly recommend these sources:

1. [OWASP Threat Modeling Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html?utm_source=chatgpt.com) — a useful introduction to the threat-modeling process and the distinctions between techniques.
2. [Microsoft Secure by Design](https://www.microsoft.com/en-us/securityengineering/sdl/practices/secure-by-design?utm_source=chatgpt.com) — practical explanation of STRIDE.
3. [GitLab Threat Modeling](https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/?utm_source=chatgpt.com) — practical explanation of PASTA and its seven stages.
4. [LINDDUN official website](https://linddun.org/threat-types/?utm_source=chatgpt.com) — privacy threat categories and examples.
5. [MITRE ATT&CK Getting Started](https://attack.mitre.org/resources/enterprise-introduction/?utm_source=chatgpt.com) — the original source for understanding ATT&CK.

**One final point:** In cybersecurity literature, the terms *methodology*, *framework*, *model*, *technique*, and *knowledge base* are sometimes used rather loosely. The classification above describes what each actually does, rather than relying solely on how a particular author labels it. That is the more useful distinction when learning threat modeling.