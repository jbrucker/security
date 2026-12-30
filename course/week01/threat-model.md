---
title: Threat Model
order: 4
---
> [!NOTE] Threat
> A **threat** is any potential cause of harm to an asset or the system.  *Not only malicious attacks.*

Threats include:

- theft by hackers or insiders
- ransomware attack that encrypts data
- hardware failures
- fire, flood, earthquake
- power or network outage
- human error

> [!NOTE] A 4-question approach to threat modeling is:
>
> - **Describe**: What are we building?
> - **Threats**: What might go wrong?
> - **Mitigation**: What are we going to do about it?
> - **Evaluate**: Did we do a good enough job? (*review and validation*)

A **threat model** specifies

- what needs to be protected (assets, functionality)
- who or what may attack it
- attacker's goal: what is the attacker is trying to achieve? (steal information, destroy data, ransom, disable service)
- attacker's capabilities
- what threats are *out of scope*
- measures to implement to prevent or thwart attacks and reduce risk
- how to review and verify?

### [OWASP][owasp-threat-model] Approach to Threat Modeling

**1. Model the System** (*What are we working on?*)

    - assets
    - users
    - what the system must do (function)
    - data flows - draw a *Data Flow Diagram* (DFD)
    - boundaries and scope

**2. Identify Threats** (*What might go wrong?*)

    - identify the *kind* of threads.  STRIDE is useful here.
    - malicious actors, their goals, and capabilities
    - actors' capabilities  (helps clarify *risk*)

**3. Response and Mitigation** (*What are we going to do about it?*)

    - Eliminate the threat, *turn off the feature that creates the attack surface* (PHP or Nginx configuration)
    - Mitigate: do something to make the threat less likely (strengthen firewall rules, geo-fencing, require MFA)
    - Transfer: transfer threat to someone else (use Gmail as corporate e-mail provider instead of self-hosting email)
    - Accept: live with the threat. Design alerts to detect it. 

**4. [Review and Validation](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html#review-and-validation)** (*Did we do a good enough job?*)

    - How complete is the threat model?
    - Do the steps taken actually work?
    - See OWASP's [Review and Validation](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html#review-and-validation) section.

### Stephen Weis's [Threat Modeling Worksheet](https://saweis.net/threatworksheet/)

[Stephen Weis](https://stweis.net) (software engineer with security focus) created a popular *[threat modeling worksheet](https://saweis.net/threatworksheet/)* with examples.
It has 8-elements:

![threat model worksheet example](https://saweis.net/threatworksheet/threat-worksheet-example.png)

Weis's approach seems less comprehensive than OWASP's Threat Modeling. 

> Note: In 2026 Weis used Claude to factor the RSA-896 challenge. His Ph.D. advisor at MIT was Ron Rivest (the "R" in "RSA")!

Helpful tools:

1. [ATT&CK Knowledge-base][mitre-attack] of known tactics and techniques.
2. [CVE] and [CWE] reporting systems.

### Parts of a Threat Model

> *A threat model is done to help you develop an overall Security Policy with Mechanisms, Audits, and V&V.*
> *So, do document your threat model, but don't make it formal.*

- **Assets to Protect**: Information, services, infrastructure, credentials
- **Threat actors and their capabilities**: Criminals, insiders, competitors, nation-state actors
- **Incentives**: what is threat actor's goal?
- **Attack scenarios**: Ways an attacker might compromise the system. Consider:
    - **Attack surfaces**: Network interfaces, applications, APIs, physical access
    - **Vulnerabilities**: Weaknesses that could be exploited
- **Prevention**: how to prevent or reduce chances of successful attack?
- **Detection**: how to detect an attack?
- **Response**: what to do during/after a compromise?
- **Validation & Verification**

---

### Definition of Vulnerability & Risk

**Vulnerability** is a weakness that allows a threat to be exploited.

- Software bugs
- Weak authentication
- Social engineering
- Weak configuration or mis-configuration

**Risks** the likelihood and impact of successfully exploiting a vulnerability. *Impact* includes loss of money, loss of property, business interruption, damage to equipment, and others.

- Theft of bank's customer data has a *severe impact*. 1) Legal penalties, 2) Loss of customers, 3) Loss of reputation, 4) possible business interruption.
- Theft of data from your PC probably has not much *impact* unless...
- A serious impact would be if a hacker can decrypt your password manager data, your passkey data, or access your crypto-currency wallet.
- Risk can be expressed as "very low", "low", "medium", "high".

---

## Threat Modeling Frameworks, Tools, and Knowledge Base

| Name                         | Description                                               | Purpose                                           |
| -----------------------------| --------------------------------------------------------- | ------------------------------------------------- |
| STRIDE                       | Threat identification framework                           | Identify & categorize potential security threats  |
| PASTA                        | Risk-based threat-modeling                                | Structures the overall process of threat analysis |
| Attack Trees                 | Threat analysis technique                                 | Explore possible attack paths in detail           |
| LINDDUN                      | Privacy threat modeling framework                         | Identify and analyze privacy threats              |
| [MITRE ATT&CK][mitre-attack] | Knowledge base of attacks, techniques, cyber intelligence | Identify threats & vulnerabilities                |
| [CVE][CVE]                   | Common Vulnerabilities & Exposures                        | Reporting system for security issues              |
| CVSS                         | Common Vulnerability Scoring System                       | How to assign a severity (1 - 10) to CVE's        |

## [MITRE ATT&CK][MITRE-ATTACK] Knowledge Base

ATT&CK stands for *Adversarial Tactics, Techniques, and Common Knowledge*. It was created by MITRE, a non-profit organization created by the U.S. government to manage research projects, esp. defense research.  MITRE has launched many projects related to cyber-security, including the [Common Vulnerability & Exposure](https://www.cve.org) (CVE) system for reporting information-system bugs and exposures.

[MITRE ATT&CK][MITRE-ATTACK] is a knowledge base of adversary behavior based on real-world observations.

ATT&CK categorizes:

- **Tactics:** Why an attacker performs an action — the attacker's objective.
- **Techniques:** How an attacker achieves that objective.
- **Procedures:** Specific implementations of techniques observed in actual attacks.
- **Threat Intelligence:** Which attackers use what tactics and techniques?  How can you spot them?
- **Defenses**

Sources: [MITRE — Getting Started with ATT&CK](https://attack.mitre.org/resources/enterprise-introduction/); [MITRE — ATT&CK FAQ](https://attack.mitre.org/resources/faq/).

## CVE and CVSS Examples

CVSS rates vulnerabilities on a scale of 0 - 10.  A "10" is something that can be reliably, remotely exploited to take-over or destroy a system.

| CVSS Score | CVE                                                                                                        |
| :--------: | ---------------------------------------------------------------------------------------------------------- |
|  **9.8**  | **PHP2Shell** [CVE 2026-109618](https://nvd.nist.gov/vuln/detail/cve-2026-109618) and [Proof of Concept on Github](https://github.com/eness/php2shell-CVE-2026-109618-CVE-2026-109619-PoC)                                                |
|  **9.2**  | **PHP2Shell** [CVE 2026-109619](https://nvd.nist.gov/vuln/detail/cve-2026-109619)                                                                                                                                                         |
| **10.0**! | Cisco VPN Flaw crashes VPN,[CVE-2026-131524](https://www.cve.org/CVERecord?id=CVE-2026-131524) and [HackerNews description](https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html), there are *more* flaws, too! |
|  **9.8**  | Microsoft **NemesIIS** *reliable server take-over with a single HTTP request!* [CVE 2026-142748](https://www.cve.org/CVERecord?id=CVE-2026-142748)                                                                                       |

HackerNews describes [Cisco VPN Flaw](https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html).

[NemesIIS article](https://cybersecuritynews.com/nemesiis-vulnerability/) in CyberSecurity News.
Ars Technica calls it "[*One of the most critical windows vulnerabilities ever*](https://arstechnica.com/security/2026/12/one-of-the-most-critical-windows-vulnerabilities-ever-keeps-getting-hammered/)".
Also in Ars, NemesIIS "[*...mass exploitation by a hacker free-for-all*](Critical Windows vulnerability is under mass exploitation by a hacker free-for-all)"

---

## STRIDE

STRIDE is a framework for identifying security threats by considering six categories of possible security violations. It was created by Microsoft.

| Category                    | Meaning                                                                 | Security property affected |
| --------------------------- | ----------------------------------------------------------------------- | -------------------------- |
| S — Spoofing               | Impersonating another user or system                                    | Authentication             |
| T — Tampering              | Unauthorized modification of data                                       | Integrity                  |
| R — Repudiation            | Denying an action without adequate evidence to establish responsibility | Accountability             |
| I — Information Disclosure | Exposing information to unauthorized parties                            | Confidentiality            |
| D — Denial of Service      | Preventing legitimate use of a service                                  | Availability               |
| E — Elevation of Privilege | Obtaining unauthorized privileges                                       | Authorization              |

To apply STRIDE, first create a representation of the system.  A **Data Flow Diagram** (DFD) is useful for information systems, including apps.  Show:

- Processes
- Data stores
- Data flows
- External entities
- Trust boundary

Then examine the elements and ask how each of the STRIDE categories could apply.

Example: a web application communicating with a database:

- Could someone impersonate the application when connecting to the database? (Spoofing)
- Could someone modify data in transit? (Tampering)
- Could a user deny having performed a transaction? (Repudiation)
- Could unauthorized users retrieve database records? (Information Disclosure)
- Could an attacker exhaust database connections? (Denial of Service)
- Could a user obtain database admin privileges? (Elevation of Privilege)
- Could a user cause a *race condition* or overlapping transactions that allow him to overwithdraw or corrupt the database? (*No STRIDE category for this.*)

STRIDE reminds the analysist to consider many different classes of threats.

Sources: [Microsoft — Secure by Design][microsoft-secure-design]; [OWASP — Threat Modeling Cheat Sheet][owasp-threat-model]

## Process for Attack Simulation and Threat Analysis (PASTA)

PASTA is a risk-centric, attacker-oriented threat-modeling methodology or *process*.

Its purpose is to connect technical threats and attack scenarios with the "business" consequences of a successful attack.

PASTA provides a seven-stage process for threat analysis. Each stage builds on the others.


| Stage | Name                      | Main activity                                                                   |
| :---: | ------------------------- | ------------------------------------------------------------------------------- |
|   1   | Define Objectives         | Establish "business" objectives, security requirements and risk considerations. |
|   2   | Define Technical Scope    | Identify system components, technologies, infrastructure, and interfaces.       |
|   3   | Application Decomposition | Map architecture, data flows, assets, entry points, and trust boundaries.       |
|   4   | Threat Analysis           | Identify relevant threat actors, their motivations and capabilities.            |
|   5   | Vulnerability Analysis    | Identify weaknesses and vulnerabilities that could be exploited.                |
|   6   | Attack Modeling           | Develop attack scenarios and paths that could achieve an attacker's objectives. |
|   7   | Risk and Impact Analysis  | Evaluate the likelihood and impact of attacks & prioritize countermeasures.     |

Example: consider an online banking application.

1. Business Objectives: protecting customer funds and personal information.
2. Technical Scope: the banking application, database, authentication service, payment interfaces.
3. Application Decomposition: Map the interactions between these components.
4. Threat Analysis: external criminals seeking money; one employee stealing or embezzling; group of employees conspiring to steal; state actor wishing to steal by outbound wire of funds.
5. Identify vulnerabilities in authentication, authorization, transaction processing, auditing logs, bypass of activity monitoring software.
6. Attack Model: how an attacker could exploit these weaknesses to transfer money or perform fraudulent customer activity.
7. Impact:  Evaluate the financial and reputational consequences.

PASTA helps an organization understand not only whether a technical threat exists, but also whether it is a significant business risk.

Sources:

- [GitLab — Threat Modeling and PASTA](https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/)
- [PASTA stages and threat-modeling techniques](https://publications.lib.chalmers.se/records/fulltext/247979/247979.pdf#page=58)
- [PASTA stages explained on GitLab](https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/#pasta-stages).

Video:

- Threat Modeling with answers: PASTA [https://www.youtube.com/watch?v=hHIgW8ZUi4A](https://www.youtube.com/watch?v=hHIgW8ZUi4A), OWASP seminar
- PASTA for Cybersecurity (OWASP 2020) [https://www.youtube.com/watch?v=8k-I3vn8C2A](https://www.youtube.com/watch?v=8k-I3vn8C2A)
- Threat Modeling Toolkit [https://www.youtube.com/watch?v=KGy_KCRUGd4](https://www.youtube.com/watch?v=KGy_KCRUGd4)

---

## Where to Learn More

1. [OWASP Threat Modeling Cheat Sheet][owasp-threat-model] — introduction to the threat-modeling process and techniques. *Too long for a "cheet sheet".*
2. [MITRE ATT&CK Getting Started][MITRE-ATTACK] — Knowledge base on known attacks, extensively categorized. This is a great resource for identifying threats, vulnerabilities, and mitigations.
3. [Microsoft Secure by Design][microsoft-secure-design] — practical explanation of STRIDE, which Microsoft invented. Note that Microsoft regularly releases incredibly **buggy software**. Even their patches contain bugs that break systems.
4. [GitLab Threat Modeling][gitLab-threat-modeling] — how GitLab uses Agentic threat modeling and a comparison of frameworks. GitLab prefers PASTA. Their threat modeling is specific for software.
5. [Gitlab Threat Modeling Howto][gitlab-threat-model-howto]

---

## Other Tools Not Covered

### Attack Trees

Attack Trees are a graphical technique for analyzing how an attacker might achieve a particular objective.

The central idea is to start with an attacker's goal and progressively decompose it into smaller goals or actions that could achieve it.

The root of the tree represents the attacker's overall objective, with branches for alternative ways of achieving that objective.

Reference: Bruce Schneier, [Attack Trees (1999)](https://www.schneier.com/academic/archives/1999/12/attack_trees.html?trk=article-ssr-frontend-pulse_little-text-block\&utm_source=chatgpt.com).

### LINDDUN

[LINDDUN][LINDDUN] is specifically concerned with identifying threats to privacy (rather than, say, information security),  based on academic research.

It defines these categories of threats to privacy:

| Category                              | Meaning                                                                                                 |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| L — Linking                           | Associating different pieces of data or activities with the same individual.                            |
| I — Identifying                       | Discovering the identity of an individual from available information.                                   |
| N — Non-repudiation                   | Being able to attribute an action or claim to an individual.                                            |
| D — Detecting                         | Discovering an individual's involvement or activity through observation.                                |
| D — Data Disclosure                   | Excessive collection, storage, processing or sharing of personal information.                           |
| U — Unawareness and Unintervenability | Failing to inform individuals or give them adequate control over the processing of their personal data. |
| N — Non-compliance                    | Failing to comply with privacy requirements, legislation or appropriate data-management practices.      |

LINDDUN is sometimes used with STRIDE. For example, a system might have adequate authentication, authorization and encryption while still collecting excessive personal information or allowing users to be tracked across different services.

This makes LINDDUN useful for designing systems that process personal information.

LINDDUN References:

- [LINDDUN — Privacy Threat Types](https://linddun.org/threat-types/)
- [OWASP on LINDDUN GO](https://devguide.owasp.org/en/04-design/01-threat-modeling/05-linddun-go/).

[owasp-threat-model]: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
[microsoft-secure-design]: https://www.microsoft.com/en-us/securityengineering/sdl/practices/secure-by-design
[mitre-attack]: https://attack.mitre.org/
[gitLab-threat-modeling]: https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/
[CVE]: https://www.cve.org
[CWE]: https://www.cwe.org
[gitlab-threat-model-howto]: https://handbook.gitlab.com/handbook/security/product-security/security-platforms-architecture/application-security/threat-modeling/howto/
[LINDDUN]: https://linddun.org/
