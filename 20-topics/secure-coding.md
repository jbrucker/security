---
title: Secure Coding
---

"*Secure coding is the practice of designing and developing software that is secure by default where security is built into every layer, not added as an afterthought.*" [GeeksForGeeks][geeksforgeeks]

[geekforgeeks]: https://www.geeksforgeeks.org/blogs/secure-coding-what-is-it-all-about/

## Secure Coding Standards

- [CERT Coding Standards](https://wiki.sei.cmu.edu/confluence/display/seccode/SEI+CERT+Coding+Standards)
  - Has coding standards for C, C++, Java, and Perl, as well as Android OS.
  - [Android Secure Coding Standard](https://wiki.sei.cmu.edu/confluence/display/android/Android+Secure+Coding+Standard) 
  - The "standards" are a collection of rules and recommendations. The rules are (nearly) the same for all languages.  For example:
    "Rule 11. Error Handling"
    "Rec 11. Error Handling"

## Common Weakness Enumeration

A community project to identify and classify hardware and software vulnerabilities, along with automated tools to identify and test for weaknesses and flaws.

Categories include buffer overflows, path traversal errors, race conditions, hard-coded secrets, and insecure random numbers.

See "CVE', "CVSS", [Static Application Security Testing][SAST], Security Testing, and Static Analysis.

[SAST]: https://en.wikipedia.org/wiki/Static_application_security_testing

NIST has a collection of [Source Code Security Analyzers](https://www.nist.gov/itl/ssd/software-quality-group/source-code-security-analyzers).

## Project - Secure Coding Standard for Python

## References

- OWASP Secure Coding Practices Quick Reference
   <https://owasp.org/projects/secure-coding-practices-quick-reference-guide>

- *Designing Secure Software*, Kohnfelder (2022). 
    Advice from an expert with extensive experience in security and software design.

- *Writing Secure Code*, 2E, LeBlanc & Howard (2002).
    Required reading at Microsoft, but rather old.
    Microsoft's own track record for software security is poor, so what does that say about this book?
