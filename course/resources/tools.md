---
title: Security Tools
---

## Online TLS Testing

- [SSL Labs](https://www.ssllabs.com/ssltest/) the most famous tool, will probe and rate your web site for TLS security.
- https://www.htbridge.com/ssl/
- https://www.htbridge.com/websec/

- [CertBot](https://certbot.eff.org/) by EFF. Mechanism used to maintain Let's Encrypt certificates.  Update certificates either manually or automatically. Can also be used to *test* your configuration

**OpenSSL** - the most popular library and collection of utilities for using TLS/SSL. You can use it to generate certificate signing requests (CSR), decode or encode data in different formats, and more.

- After the HeartBleed attack (due to a bug in OpenSSL), an audit of the OpenSSL source found it to be bloated and of poor quality.
- Google and Amazon both developed their own alternative TLS libraries that is much smaller, by omitting a lot of non-essential code from OpenSSL and omitting many OpenSSL utilitiies.
- The Amazon library [s2n-tls](https://github.com/aws/s2n-tls) is general use; the Google library [BoringSSL](https://github.com/google/boringssl) is designed for Google's use only, but is open source.
- [OpenSSL Cheat Sheet](docs/OpenSSL Cheat Sheet.pdf) 


## [CISA Cybersecurity Tools and Services][cisa-tools]

[cisa-tools]: https://www.cisa.gov/resources-tools/resources/no-cost-cybersecurity-services-and-tools

- [Cyber Hygiene Service](https://www.cisa.gov/cyber-hygiene-services)
- [Known Exploited Vulnerabilities](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (KEV) catalog at CISA.
- [Cybersecurity Evaluation Tool](https://www.cisa.gov/resources-tools/services/cyber-security-evaluation-tool-csetr) - downloadable evaluation app
    - Its a guided evaluation questions app, not something that actually evaluates your system.
    - [CSET on Github](https://github.com/cisagov/cset/releases) for Windows .exe and source code.
    - **Size greater than 1.3 GB.** Uses .Net Framework and Angular.
- [Logging Reference Architecutre](https://www.cisa.gov/resources-tools/resources/logging-reference-architecture) in progress. Due by Sept. 2026.

[CISA on Github](https://github.com/orgs/cisagov/) <https://github.com/orgs/cisagov/> base for CISA [repositories](https://github.com/orgs/cisagov/repositories).
     - Several apps use Ansible to deploy to remote hosts, with Ansible "role" repos.

## CISA Cyber-Security Scanning Service

The Cyber-Hygiene (CyHy) service scans a client's network for vulnerabilities. It's available to U.S. organizations and companies, and (apparently) qualifying international organizations.  An organization must apply (by email) for the service.

[Cyber-Hygiene Service overview](https://www.cisa.gov/cyber-hygiene-services)
and [video](https://www.youtube.com/watch?v=j-2R5iHJjQ8).

## Threat Modeling Tools

Tools you should know:

| Tool      | Use         |
|-----------|-------------|
| Dread Dragon | (**Non-AI**) Create visual model, identify actors, threats, mitigations |
| Model + LLM | Invoke an LLM directly with your artifacts to produce a threat model |
| Paranoid-cli | Iterative AI-assisted tool in Python applies threat frameworks and knowledge base |
| Precogly  | Like Paranoid but more enterprise focus and comprehensive. Web-based UI but some learning curve. |

1. OWASP [Threat Dragon][threat-dragon]

    - A non-AI tool.
    - available as a desktop application or self-hosted web app in Docker 
    - Use [Threat Dragon][threat-dragon] to construct data-flow diagrams including system components and trust boundary.
    - Threats and mitigations can be added (a) manually, (b) Threat Dragon's rule-based engine, which identifies threats based on your flow diagram
    - many good Youtube videos on how to use it

[threat-dragon]: https://owasp.org/www-project-threat-dragon/

2. OWASP [Precogly][Precogly]

    - [Precogly.org][Precogly] is an open-source, AI-assisted threat modeling platform (tool and framework)
    - it can be tailored by adding library packs (like Mitre ATT&CK, STRIDE, AWS Azure).  
    - you provide a system description and/or diagrams. Procogly uses LLMs to build a threat model.
    - You can run it locally in Docker or on their web platform.
    - [Youtube Video](https://youtu.be/iSDU88X0XMw?si=RA40EyQtI4DBPpu6) is good description of what it does, and you'll learn some threat modeling concepts.
    - how to [prompt Claude to generate a threat model][Precogly-AI-TM-generation] for input to Precogly, from the [Precogly documentation][Precogly-docs]

> [!NOTE] [Precogly AI Model Generation][Precogly-AI-TM-generation] is a useful guide (with explanations) of what to include in your system description when using AI to create a threat model.

[Precogly]: https://www.precogly.org/
[Precogly-docs]: https://precogly.github.io/precogly/
[Precogly-AI-TM-generation]: https://precogly.github.io/precogly/guides/ai-threat-model-generation/

3. Paranoid

    -[Paranoid](https://pypi.org/project/paranoid-cli/) is a self-hosted tool written in Python.  It uses an LLM as backend.

- Paranoid accepts architecture diagrams (PNG, JPG, Mermaid, maybe others) and text descriptions as input. 

- Local LLM: Can use a locally installed Ollama instance, so the entire process can run locally.

4. Use an LLM Directly for Threat Modeling

    - use a Chatbot like Claude or ChatGPT to create a threat model
    - input a system description and security goals into a chat assistant 
    - [Precogly AI Model Generation][Precogly-AI-TM-generation] is a useful guide to what to include in your system description for Ai-chatbot threat modeling.

5. STRIDE-GPT

    - To be completed.  
    - Good for agent-based analysis of code repositories and identifying threats to web applications. Less useful for a system with multiple, non-software components

6. [Threat Shield][threat-shield]

    - An open-source, AI-assisted tool from Germany.
    - run [Threat Shield][threat-shield] in a Docker container on your own machine.  Requires an OpenAI API key.

[threat-shield]: https://threatshield.eu/

7. [AITM][AITM] looks similar in approach to Threat Shield.

    You describe your system architecture and the tool will:
    - Identify assets: components, services, databases, external dependencies
    - Map data flows: communication paths, protocols, encryption status
    - Discovers threats: using STRIDE methodology with CWE mapping
    - Score risks by severity
    - Recommend mitigation: specific, actionable fixes for each threat
    - Backend can be OpenAI, Amazon Bedrock, or Ollama
    - The [Github repo][AITM] has a [cost comparison](https://github.com/aisecuritytools-ai/ai-powered-threat-modeling#%EF%B8%8F-supported-models)

[AITM]: https://github.com/aisecuritytools-ai/ai-powered-threat-modeling

8. Red Hat Agentic-threat-modeling (Red Hat Product Security)

    - For a code base, it profiles likely attacks on a feature or service, then writes narrative attack scenarios.  
    - intended to analyze software assets (code).
    - A free module for Claude Code, Cursor, and Gemini CLI. 
    - You must have an account (API key) for the model you choose

