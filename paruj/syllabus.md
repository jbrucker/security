## Topics

1. Security Fundamentals
    - "Reflections on Trusting Trust"
    - Security Policy & Threat Model
    - Mechanisms & Assurances
    - Access Control: AAA
    - Cryptography

2. Memory safety

3. Anonymity
     - HTTPS vs Tor
     - Client-side anonymity
     - Server-side anonymity
     - Pseudonymity and linkability

4. Web Appication Security
     - XSS
     - SQL Injection
     - Session hijacking
     - Cross-site request forgery
     - [me] path traversal, punicode

5. Modern Attacks
     - Heartbleed & Shellshock
     - Meltdown and Spectre
     - Attacks on cryptocurrency on Ethereum
     - 12/23/26 Weak cryptowallet keys (SN 1110)

## Week 1

Course Description - https://docs.google.com/document/d/1uxy1U77ALWQaVaQ9zz6nwAcXgqViuclcxH6S2vYvDgU/

Hack Task - intro to picoCTF <https://picoctf.org>

> From Wikipedia: Squid Agent Framework - agent to solve CTF tasks

## Week 2

T-diagrams

Reflections on Trusting Trust

Exercise: Low-level C coding

## Week 3 - Understanding Computer Security & Threat Modeling

Understanding Computer Security
presentation: https://classroom.google.com/w/NzQ0MjM5MDY4MTUy/t/all

Butler Lampson, Computer Security in the Real World (IEEE June 2004)

Threat Modeling, Stephen Weis worksheet https://saweis.net/threatworksheet/o

Exercise on Threat Modeling

Questions about Computer Security

## Week 4 - Security Case Studies

Security Case Studies (pptx)
1. Failures
    - Sarah Palin's Email on Yahoo, password recover asks questions that hacker could find answers to: DoB, high school, etc.
    - Fairfax primary school policy error let a student obtain complete control
      Get teacher's passwd; add principle as a student; change principle passwd
      ttps://www.washingtonpost.com/wp-dyn/content/article/2010/04/14/AR2010041404159.html
    - Mat Honan Twitter account take-over.
      GMail password reset via backup acct (`m***n@me.com`)
      Reset password to me.com account using pre-set recovery questions.
      To answer recovery question, created a new credit card on Amazon..

2. Threat Modeling Failure

3. Failures in Security Mechanisms
    - iCloud "Find my iPhone" service did not limit password attempts.
    - Android random number generator (Java SecureRandom) did not reseed
      PRNG generator
    - Sony Playstation encryption keys hacked due to reused nonce.
    - Two separate hacks on hardware crypto-wallets result in loss of
      millions of dollars of bitcoin

## Week 5 - Symmetric-key Cryptography

Slides: classic algorithms, CBC, counter block chaining, AES, Kerberos,
        Diffie-Hellman key exchange

Exercise - questoins on security failures & algorithms

## Week 6 - Public Key Cryptography

RSA, ECC, Secure Hash function, Digital Signatures, non-repudiation
PKI: CAs, details of X.509 format, TLS and session keys

## Week 7 - Memory Safety

Layout and use of the stack
Buffer overflow attacks
Defenses: stack canary, nonexecutable stack
Work-around: "Return to libc" system() and spawn a shell
   Return-oriented Programming
Defenses: ASLR

## Week 8 - Memory safety, part 2

## Week 9 - Authentication

https://docs.google.com/presentation/d/1_oqX69pywPLhtS42-WLx03-MewqqWBxsSE5pUm2Vo5Y/edit

why authentication is necessary to apply CIA 
identity, subjects, and authentication

Authentication checks
- password
- how to store passwprds securely?
- attacks on passwords: rainbow tables; defense: salting
- biometrics
- 2FA via TOTP or SMS
- Passkeys
- Authentication on blockchain

## Week 10 - Anonymity

Online tracking
  - tracking cookies
  - add: tracking "pixels", browser finger-printing, app on localhost
TOR network

## Week 11 - Infrastructure Security

Warehouse-scale computing & Cloud Computer (introduction)
Google Infrastructure Security Design Overview
  https://docs.cloud.google.com/docs/security/infrastructure/design
Presentation on Google's Cloud Security
  google_infrastructure_security.pptx

## Week 12 - Web Security

