---
title: Supplemental Reading
---

[Professor Messer's CompTIA Security+ Course](https://www.professormesser.com/security-plus/sy0-501/sy0-501-training-course/) (SY0-501), paid online course.

[Intro to DNS Security](https://www.cloudflare.com/learning/dns/dns-security/) by Cloudflare.

- Cloudflare is a leading network security firm that provides both DNS and DNS-over-HTTPS (DOH) service.  Firefox's default DOH provider is Cloudflare.
- Cloudflare's DNS servers are 1.1.1.1 and 1.1.1.2 (filters malicious sites).

[Intro to TLS](https://hpbn.co/transport-layer-security-tls/), essential knowledge for developers using secure network connections.

**Let's Encrypt**: [Documentation](https://letsencrypt.org/docs/),
[Getting Started](https://letsencrypt.org/getting-started/), and
[Rate Limits](https://letsencrypt.org/docs/rate-limits/)

[CertBot](https://certbot.eff.org/) by EFF. Mechanism used to maintain Let's Encrypt certificates.  Can update certificates manually or automatically.

## Books



## Online TLS Testing Tools

- [SSL Labs](https://www.ssllabs.com/ssltest/) the most famous tool, will probe and rate your web site for TLS security.
- https://www.htbridge.com/ssl/
- https://www.htbridge.com/websec/

OpenSSL - a standard library and collection of utilities for using SSL/TLS. You can use it to generate certificate signing requests (CSR), decode or encode data in different formats, and more.

- After the HeartBleed attack (due to a bug in OpenSSL), an audit of the source code found it to be of poor quality.
- Both Google and Amazon have developed their own alternatives to OpenSSL that are much smaller.  In part, they did it by omitting a lot of experimental or non-essential code from OpenSSL.
- [OpenSSL Cheat Sheet](docs/OpenSSL Cheat Sheet.pdf) 

## Recommended Curriculum for Cybersecurity

ACM & IEEE [Cybersecurity Curriculum](docs/Cybersecurity-Curricula-2017.pdf) - if you want to know what a security professional *should* know.

