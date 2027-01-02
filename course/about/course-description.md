---
title: Course Description
--- 

 Location                   | Description
:---------------------------|:---------------------
Class Meeting               | CPE Room 709, Thursday 9:00 - 12:00
Instructor                  | James Brucker, CPE 417, [email("J","Brucker",7)](#code-for-email). 
Weekly Material & Assignments | [Google Classroom][google-classroom] Code: **`bvxe6o5q`**
Lecture Material & Summaries  | [Lecture Notes][lecture-notes]

You are welcome to stop by my office any time, *except* Thursday morning before class (unless its urgent).  

We can also meet online via Discord or Google Meet. 
Email or message me to arrange a time.

[google-classroom]: https://classroom.google.com/c/ODk0NTQwMzA3OTg3?cjc=bvxe6o5q/
[lecture-notes]: https://jbrucker.github.io/security/


## SKE Official Course Description

01219411 ความมั ่นคงของระบบคอมพิวเตอร์ (Computer Systems Security)

การรักษาความมั ่นคงของระบบคอมพิวเตอร์ การควบคุมการเข้าถึง การพิสูจน์ตัว
จริง ระดบัสทิธิ์วทิ ยาการเขา้รหสัลบั ความปลอดภยัของระบบ การส ารองขอ้ มูลและการกู้
ระบบ นโยบายด้านความมั ่นคง

Computer security; access control; authentication; authorization; cryptography;
system safety; system backup and recovery, security policies.

> Buzz words without any detail.

## Overview & Goal

Learn security concepts, how to design a secure system, mechanisms and tools for security.  Where feasible, we will include the use of AI in security.

## Prerequisites

- Software Development Security - SKE 01219325
- Computer Networks, such as 01204421 or 01219224

## Code for Email

```python
DOMAIN = "ku.th"

def email(firstname: str, lastname: str, nlast: int = 1) -> str:
    """Return the email address for a KU person."""
    # \u0040 is Unicode for 'at' symbol
    return f"{firstname}.{lastname[0:nlast]}\u0040{DOMAIN}"
```

**Why Obfuscate Email Addresses?**

Software "bots" scan web pages and collect email addresses for spam and phishing. Bots are not fooled by tricks like 

> "bill.gates [at] microsoft dot com" 

Bots know how to use *regular expressions*!

***Has Your Email And Other Data Been Exposed?***

Visit [Have I Been Pwned?](https://haveibeenpwned.com). It will show what
data breaches contain your email address!

"Have I Been Pwned" does *not* send your email or password over the network --
it sends a *partial hash* to the server, and the server returns likely matches.  
Your browser does the actual comparison.

