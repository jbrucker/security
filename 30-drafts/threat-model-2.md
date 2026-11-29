---
title: Threat Model
---

# **Threat modeling in software security**

A threat model is a structured description of how a system could be
attacked, the impact of the attacks, and what should be done to prevent,
detect, or limit those attacks.
It is a security design tool, not a checklist of vulnerabilities.

Its purpose is to help developers make informed security decisions during
design and development, rather than discovering security weaknesses
after deployment.

## What a threat model includes

A useful threat model typically includes the following elements.

### 1. System description and scope

What is being analyzed?

- The application, services, APIs, databases, and infrastructure
- The system's intended functions
- External services and dependencies
- What is included and excluded from the analysis

### 2. Assets to protect

Identifies what has value and needs protection.

Examples include:

- User credentials and authentication tokens
- Personal or financial information
- Encryption keys
- Source code and intellectual property
- Application (or system) availability and integrity

Assets are not limited to data. Computing resources and service availability
can also be assets.

### 3. Threat actors and their capabilities

Identify potential attackers and their capabilities.

The model should include the actor's motivation, goals, access, and technical capabilities.


Examples include:

- External criminals
- Malicious insiders (authenticated users)
- Competitors or other targeted organizations
- Automated bots and malware
- Compromised third-party services (this is really an *attack vector*)
- Attacker with physical access


### 4. System architecture and trust boundaries

Describe how the system works and where security boundaries exist.

- Components and processes
- Data flows between components
- Network connections
- Authentication mechanism
- Privilege boundaries
- External interfaces and APIs

Trust boundaries are important. An application 
server might trust requests from an internal service but not requests
from the public internet.

### 5. Threats and attack scenarios

Describe specific ways the system could be attacked.

Examples:

- SQL injection.
- Cross-site scripting (XSS).
- Credential theft.
- Session hijacking.
- Privilege escalation.
- Unauthorized access to sensitive data.
- Denial-of-service attacks.
- Man-in-the-middle attacks.
- Supply-chain compromise.

A good threat model describes how an attack could happen, not merely the\
name of a vulnerability.

### 6. Vulnerabilities and weaknesses

Identifies weaknesses that could allow threats to succeed.

Examples:

- Insufficient input validation
- User input passed to a shell command
- Weak authentication or authentication bypass
- Incorrect access-control rules or excessive privileges
- Insecure default configuration
- Weaknesses in software dependencies


### 7. Risk assessment

Evaluate the significance of each threat.

A common approach considers:

- Likelihood of exploitation
- Impact: What would happen if it succeeded?

Risk is often classified using qualitative levels such as low, medium, high,\
and critical.

More formal assessments may use numerical scoring, but the important point\
is to establish priorities.

### 8. Security controls and mitigations

Measures to prevent, detect, or limit attacks.
The threat model should connect each important threat to one or more proposed\
mitigations.

Examples

- Enforce strong authentication with multifactor authentication.
- Apply least privilege
- Always validate input. Use parameterized SQL queries
- Isolate components
- Rate limiting and abuse detection.
- Implement logging, real-time log analysis, and security monitoring
- Network segmentation and restriction
- Regular patching
- Review dependecies; strict dependency management including indirect dependencies
- Backups and recovery procedures (example: *Chaos Monkey* days)

> Use of Network Segmentatiion
>
> Do you have a home network with IoT devices, such as a TV, Alexa, or connected appliance?
> Use VLANs, separate routers ("*three dumb routers*"), or a guest network to separate IoT devices
> from you computer and smartphones


### 9. Residual risk and assumptions

Documents risks that remain after mitigations are applied.

It should also record assumptions and limitations, such as:

- Which external services are trusted.
- Whether users' devices are considered compromised.
- Which network environments are assumed to be secure.
- Which threats are outside the scope of the analysis.


## **Example: a web application**

Consider a web application with user accounts, a database, and an API.

| Threat                | Potential consequence          | Possible mitigation              |
| --------------------- | ------------------------------ | -------------------------------- |
| SQL injection         | Unauthorized database access   | Parameterized queries            |
| Stolen passwords      | Account compromise             | MFA, secure password storage     |
| Broken access control | Access to another user's data  | Server-side authorization        |
| XSS                   | Theft of session information   | Output encoding, CSP             |
| Denial of service     | Application unavailable        | Rate limiting, traffic filtering |
| Database theft        | Exposure of stored information | Encryption, restricted access    |

This table is a simplified threat register. A complete model would also\
describe the architecture, attack paths, risk levels, and assumptions.

## **Common threat modeling methodologies**

Several established approaches are used in software security.

### **STRIDE**

STRIDE is a Microsoft-developed framework that categorizes threats into\
six types:

| Category               | Meaning                                     |
| ---------------------- | ------------------------------------------- |
| Spoofing               | Pretending to be another user or system     |
| Tampering              | Unauthorized modification of data           |
| Repudiation            | Denying an action without adequate evidence |
| Information disclosure | Exposing confidential information           |
| Denial of service      | Making a system unavailable                 |
| Elevation of privilege | Obtaining unauthorized permissions          |

STRIDE is useful for systematically examining system components and data\
flows.

Reference: [Microsoft STRIDE threat modeling](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats)

### Attack Trees

Attack trees represent possible ways an attacker could achieve a particular\
objective.

For example, an objective might be to obtain access to a user's account.\
Possible branches could include:

- Steal the user's password
- Steal an authentication token
- Exploit an authentication vulnerability.
- Compromise the user's device.

Attack trees help identify alternative attack paths and dependencies.

### MITRE ATT&CK

[MITRE ATT&CK](https://attack.mitre.org/) is a knowledge base of observed
attack tactics and techniques.

It is useful for understanding how real-world attackers operate,
and mapping attacks to defenses.


## What is a Useful Threat Model?

A useful threat model is not necessarily a large document. 

Its usefulness depends on whether it:

1. Accurately represents the system and trust boundaries
2. Identifies realistic attackers and their capabilities
3. Identifies concrete attack scenarios.
4. Prioritizes threats according to their consequences.
5. Leads to specific, testable security controls.
6. Is updated as the system & threats evolve

## References

- [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling)
- [Microsoft Threat Modeling](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool)
- [MITRE ATT&CK](https://attack.mitre.org/)
- [NIST SP 800-154: Guide to Data-Centric System Threat Modeling](https://csrc.nist.gov/pubs/sp/800/154/ipd)


