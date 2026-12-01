---
title: Security Tools
---

# Security Tools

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

