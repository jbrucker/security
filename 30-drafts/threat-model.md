---
title: Threat Model
---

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
  blah, blah, blah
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
> These days, *Zero Trust* in a more preferred design.

### 5. Threats and attack scenarios

Describe specific ways the system could be attacked.

Examples:

- Stealing credentials
- Exploiting an input-validation flaw
- Modifying data without authorization
- Intercepting sensitive communications
- Exhausting resources to cause denial of service
- Compromising a software dependency

### 6. Vulnerabilities and weaknesses

Identifies weaknesses that could allow the threats to succeed.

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
- Impact if successful
- Difficulty of detection or recovery

Risks are often ranked as critical, high, medium, or low.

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

Document:

- Risks that remain after mitigation
- Security assumptions
- Limitations of the analysis
- Who accepts the remaining risk
- When the model should be reviewed

## **A simple example: a web application**

Consider a web application that stores user account information.

```flowchart
Internet user
     |
     | HTTPS
     v
Web application
     |
     | Database connection
     v
Database server
     |
     v
User account records
```

Its threat model might contain:

| Element        | Example                                                    |
| -------------- | ---------------------------------------------------------- |
| Asset          | User passwords and account data                            |
| Threat actor   | An unauthenticated internet attacker                       |
| Entry point    | Login form and public API                                  |
| Trust boundary | Web server to internal database                            |
| Threat         | SQL injection                                              |
| Weakness       | User input incorporated into SQL statements                |
| Impact         | Unauthorized access to or modification of database records |
| Mitigation     | Parameterized queries and restricted database privileges   |
| Residual risk  | Other application flaws or compromised credentials         |

The threat model does not merely say "SQL injection is dangerous." It connects the threat to a specific system component, identifies the conditions that enable it, evaluates its consequences, and establishes appropriate controls.

## **Threat modeling methods**

Several established methods help organize this analysis.

### **STRIDE**

[Microsoft STRIDE threat modeling](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats?utm_source=chatgpt.com)

STRIDE is a threat-classification framework. It identifies six categories:

| Category               | Security concern                            |
| ---------------------- | ------------------------------------------- |
| Spoofing               | Impersonating another user or system        |
| Tampering              | Unauthorized modification of data           |
| Repudiation            | Denying an action without adequate evidence |
| Information disclosure | Exposing confidential information           |
| Denial of service      | Preventing legitimate use                   |
| Elevation of privilege | Gaining unauthorized permissions            |

STRIDE is particularly useful when examining components and data flows in a system architecture.

### **Attack trees**

Attack trees represent an attacker's goal and the alternative or combined steps that could achieve it.

For example, the goal "steal a user's account" might branch into:

- Steal the password
- Steal an authentication token
- Exploit account recovery
- Compromise the user's device

Attack trees are useful for exploring attack paths and identifying where controls can interrupt them.

### MITRE ATT&CK

[MITRE ATT&CK](https://attack.mitre.org/) is a knowledge base of observed
attack tactics and techniques.

It is useful for understanding how real-world attackers operate,
and mapping attacks to defenses.

## References

- [OWASP Threat Modeling](https://owasp.org/www-community/Threat_Modeling)
- [Microsoft Threat Modeling](https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool)
- [MITRE ATT&CK](https://attack.mitre.org/)
- [NIST SP 800-154: Guide to Data-Centric System Threat Modeling](https://csrc.nist.gov/pubs/sp/800/154/ipd)
