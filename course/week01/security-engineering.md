---
title: How to Design System Security?
order: 2
---

> How complex your process is and how much documentation is required depend
> on the risks to the system and the cost of failures.  The process described
> here is a compromise between learning about security and simplicity.

## How to Design Security of a System?

```mermaid
flowchart TD
    A["1. Define Scope, Assets, and Security Goals<br/>What are we protecting?<br/>What do we want to achieve?"]
    B["2. Threat Model<br/>What can go wrong; which threats matter most?"]
    C["3. Security Design<br/>How will we address the threats?<br/>What security rules, policies, and principles will we apply?<br/>What assurances will be provided?"]
    D["4. Security Architecture<br/>What hardware, software, controls, and <br/> mechanisms will enforce the rules?"]
    E["5. Implementation and V&V<br/>Steps to implementing the security design.<br/>Test, monitor, and review."]

    A --> B
    B --> C
    C --> D
    D --> E

    style A fill:#DCEFE3,stroke:#39865A,color:#000
    style B fill:#DCE8F7,stroke:#3976B9,color:#000
    style C fill:#DCE8F7,stroke:#3976B9,color:#000
    style D fill:#DCEFE3,stroke:#39865A,color:#000
    style E fill:#DCEFE3,stroke:#3986B9,color:#000
```


> Terminology:
> In some files I use **security model** to refer to the requirements, scope, assets, security architecture, and assurances, but not the threat model.
> But "security model" can refer to more abstract models such as Bell-LaPadula and Biba.
> I'm looking for a better term.  
> For now "System Security Plan" seems to be the best.

### 1 Scope, Assets, and Security Objectives

- Describe the system. What is it we are protecting?
- Specify the assets, boundaries, and constraints.
- Create an inventory of assets.
- may include "stakeholders" and their roles [in a home network, a "guest" (role) may use the network with fewer privileges]

Define Security Objectives after you understand the scope of system and assets

- Confidentiality, Integrity, Availability
- Compliance: what laws, regulations, or standards must be satisfied?
    - what data do we have and where is it?
- may include Safety, Privacy, Accountability, and Authenticity

### 2. Threat Modeling and Risk Assessment

What can go wrong?  What could defeat the security objectives?

### 3. System Security Design, *aka* "Security Model" or "Security Policy"

The security design includes

- policies
- security requirements, the required protections
- measures to satisfy laws, regulations, or standards
- assurances: how will we know its working and the policies are being followed?

Use the threat analysis to help identify what is needed.

Example: Home Network

- Separate trusted hosts, IoT devices, and guests into different network segments.
- Restrict communication between network segments.
- Require strong authentication for administrative access.
- Define firewall rules governing permitted network traffic.
- Establish how updates are handled.

Appendix C.3 of *Engineering Trustworthy Secure Systems* (NIST SP 800-160) defines the difference between *requirements*, *policy*, and 
*Guide to Computer Network Security* by Joseph Kizza, Section 7.2 (p. 156) has a long list of items to cover in a "Security Policy", another name for a Security Design or Security Plan.

### 4. Security Architecture

- physical and logical organization of the system
- controls (mechanisms)
- trust zones and trust boundary(s)

### 5. Implementation and V&V

How will the security architecture be implemented?  What mechanisms for assurances?
Establish:

- What assets need protection?
- Who might attack them?
- What attack surfaces exist?
- What vulnerabilities or weaknesses could be exploited?
- What are the likely consequences of successful attacks?
- Which threats deserve the highest priority?

The result is an understanding of the security problems that your design needs to address.


## References

1. **Primary reference**: NIST SP 800-160 Vol. 1 Rev. 1, [*Engineering Trustworthy Secure Systems*](https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final)
    - excellent single reference covering security engineering.
    - NIST does not prescribe the same steps used here.
    - Covers:
        - Understanding stakeholder needs and assets.
        - Defining security requirements.
        - Security risk and threat considerations.
        - Security architecture and design.
        - Security implementation.
        - Verification, validation, and assurance.

2. **Threat Modeling**: [*OWASP Threat Modeling Cheat Sheet*](https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html)

    - Uses a structured threat-modeling process:
    - System decomposition.
    - Threat identification.
    - Threat ranking.
    - Mitigation.
    - Review and validation.
    - STRIDE and other techniques
    - useful: explanation of the four fundamental threat-modeling questions.

3. [*Microsoft Security Development Lifecycle*](https://learn.microsoft.com/en-us/windows/security/security-foundations/msft-security-dev-lifecycle). 
    - Secure *software* development lifecycle. Not application to broader range of systems.
    - Used at Microsoft since 2004, but their software is *still* riddled with bugs. So why should we trust it?

4. For scope and risk: NIST SP 800-30 Rev. 1, [*Guide for Conducting Risk Assessments*],
5. NIST SP 800-37 Rev. 2, [*Risk Management Framework]() - categorize the system by C.I.A. impact.
6. Ross Anderson, [*Security Engineering*]() 3E. Free online. Covers design principles, policy, and real-world failures.
7. Verification and validation: NIST SP 800-53A, which describes how to assess controls, and NIST SP 800-115, the technical guide to security testing.
8. Control catalogs for the implementation step: NIST SP 800-53 or the CIS Controls (v8).

**For a small network or small business**

- NIST IR 7621 Rev. 1, *Small Business Information Security: The Fundamentals*, is short and practical.
- The CIS Controls Implementation Group 1 is a prioritized baseline designed for small organizations.
- NIST CSF 2.0 has small-business quick-start guides.
