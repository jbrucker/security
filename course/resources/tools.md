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

The Cyber-Hygiene (CyHy) service scans a client's network for vulnerabilities. It's available to U.S. organizations and companies, and (apparently) qualifying international organizations.

[Cyber-Hygiene Service overview](https://www.cisa.gov/cyber-hygiene-services)
and [video](https://www.youtube.com/watch?v=j-2R5iHJjQ8).

An organization has to apply (by email) for the service.

