---
title: How to Design for Security?
---

> How complex your process is and how much documentation is required depend
> on the application (of course).  The process described here is a compromise
> between learning about security and simplicity.

## How to Design Security of a System?

```mermaid
flowchart TD
    A["1. Define Scope, Assets, and Security Objectives<br/>What are we protecting? What do we want to achieve?"]
    B["2. Threat Model<br/>What can go wrong, and which threats matter most?"]
    C["3. Security Design<br/>How will we address the threats?<br/>What security rules, policies, and principles will we apply? What assurances will be provided?"]
    D["4. Security Architecture<br/>What hardware, software, controls, and mechanisms <br/> will enforce the rules?"]
    E["5. Implementation and V&V<br/>What hardware, software, configurations,and controls <br/> will enforce those rules?"]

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
> In some files I use **security model** to refer to the requirements, scope, assets, security architecture, etc, but not the threat model.
> But "security model" also refers to more abstract models such as Bell-LaPadula and Biba.
> I'm still looking for a better term.  For now "System Security Plan" seems to be the best.

### 1 Scope, Assets, and Security Objectives

- Context: what is it we are protecting?
- Specify the assets, boundaries, and constraints.
- Create an inventory of assets.
- may include "stakeholders", especially users of the system and their roles (for a home network, a "guest" may use your network with fewer privileges)

Define Security Objectives once you understand the scope of system and assets

- Confidentiality, Integrity, Availability
- Compliance: what laws, regulations, or standards must be satisfied?
   - what data do we have and where is it?
- may include Safety, Privacy, Accountability, and Authenticity

### 2. Threat Modeling and Risk Assessment

What can go wrong?  What could defeat the security objectives?

### 3. System Security Design (*aka* Security Model)

The security design should include

- policies
- security requirements, the required protections
- measures taken to satify laws, regulation, or standards
- assurances: how will we know its working and the policies are being followed?

Use the threat analysis to help identify what is needed.

- Separate trusted, IoT and guest devices into different network segments.
- Restrict communication between network segments.
- Require strong authentication for administrative access.
- Restrict access to sensitive devices and services.
- Define firewall rules governing permitted network traffic.
- Establish how security monitoring and updates are handled.

In *Guide to Computer Network Security* by Joseph Kizza, Section 7.2 (p. 156) gives a list of items to cover in a "Security Policy", another name for a Security Design or Security Plan.

### 4. Security Architecture

- controls
- trust zones and trust boundary(s)
- assurances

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
