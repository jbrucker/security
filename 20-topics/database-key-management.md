---
title: Management of Keys for Database Ecnryption
---

> When using an encrypted database, how can we securely store and
> manage the encryption/decryption keys?

Yes. In a well-designed enterprise system, there is typically a **hierarchy of keys**, and the highest-level key material is protected by an HSM or equivalent hardware-backed mechanism. But there usually isn't simply one ordinary "master password" sitting in the KMS.

A common architecture is **envelope encryption**.

### Typical hierarchy

```text
                 Root / master key
                 ┌───────────────┐
                 │      HSM      │
                 └───────┬───────┘
                         │
                 encrypts/wraps
                         │
                         ▼
                 Key-encryption key
                       (KEK)
                         │
                 encrypts/wraps
                         │
                         ▼
                  Data encryption key
                       (DEK)
                         │
                   encrypts
                         │
                         ▼
                    Database
```

The terminology varies between products. For example, AWS calls its long-lived KMS key a **KMS key/root key**, while the key actually used for bulk data encryption can be a **data key**. AWS explicitly describes this envelope-encryption model. ([AWS Documentation][1])

### The important trick

The KMS does **not** normally have to give the database its highest-level key.

Suppose the database has a 256-bit DEK:

```text
DEK = 256-bit random key
```

The database uses that key directly:

```text
database plaintext
       │
       ▼
      DEK
       │
       ▼
database ciphertext
```

But the DEK itself is stored in encrypted form:

```text
Encrypted-DEK = Encrypt(KEK, DEK)
```

So the database can store:

```text
database files
encrypted DEK
```

without possessing the KEK.

When the database starts, or needs the key, it authenticates to the KMS and asks it to **unwrap** the DEK.

---

## Does the master key actually reside in the HSM?

For a high-security KMS, essentially yes—but there can be another level of hierarchy inside the HSM itself.

For example, AWS KMS describes an internal hierarchy including:

```text
domain key
    ↓
HSM backing key
    ↓
derived encryption key
    ↓
customer KMS key / data key
```

The relevant key material remains inside the HSM boundary in plaintext only when needed for cryptographic operations. ([AWS Documentation][2])

The important security property is:

> **The highest-level secret key is never available to the normal operating system as an ordinary file or environment variable.**

An administrator who compromises the KMS server therefore shouldn't be able to simply run:

```text
cat /etc/kms/master.key
```

and obtain the root key.

AWS, for example, states that its KMS key material does not leave its HSMs in plaintext. ([AWS Documentation][3])

---

## What happens when the database needs the key?

A simplified sequence is:

```text
        Database                  KMS/HSM
           │                         │
           │ authenticate            │
           │────────────────────────►│
           │                         │
           │ "unwrap this DEK"       │
           │────────────────────────►│
           │                         │
           │       plaintext DEK     │
           │◄────────────────────────│
           │                         │
           ▼
      decrypt database
```

There is an important wrinkle here.

For performance reasons, the database **does not normally ask the HSM to decrypt every database page**.

Instead:

```text
                         KMS/HSM
                            │
                       unwrap DEK
                            │
                            ▼
                     Database process
                            │
                            │ DEK in RAM
                            ▼
                 ┌──────────────────────┐
                 │ database encryption  │
                 │ AES-GCM / AES etc.   │
                 └──────────────────────┘
                            │
                            ▼
                           SSD
```

The database gets the DEK, keeps it in protected process memory for as long as necessary, and performs the high-volume AES encryption/decryption itself.

This is why the KMS doesn't become a performance bottleneck.

For example, AWS's `GenerateDataKey` operation can return both a plaintext data key for immediate use and an encrypted copy for storage. ([AWS Documentation][4])

---

## So where is the vulnerability?

This introduces an important distinction between **key theft** and **unauthorized key use**.

Imagine an attacker compromises the database server.

They might not be able to extract the KMS's master key:

```text
             Attacker
                │
                X
                │
        ┌───────▼───────┐
        │     KMS/HSM   │
        │ master key    │
        └───────────────┘
```

But if the compromised database process has permission to ask:

```text
KMS: "Please decrypt this database DEK."
```

the attacker may be able to make the same request.

That is why **access control around the KMS is just as important as the HSM itself**.

Microsoft explicitly points out this distinction: an attacker doesn't necessarily need to extract the key from an HSM if they can abuse an authorized wrap/unwrap operation through the API. ([Microsoft Learn][5])

Consequently, production systems generally combine:

* HSM-protected key material
* strong application/service authentication
* narrowly scoped authorization policies
* separation of duties
* audit logging
* key rotation
* network restrictions
* non-exportable keys
* short-lived credentials
* sometimes workload identity/attestation

---

## And there may be several levels of "master key"

This is where the terminology can become confusing.

A real KMS may look more like:

```text
             HSM root/domain keys
                      │
                      ▼
              KMS master/root key
                      │
              ┌───────┴────────┐
              ▼                ▼
         Database KEK       Backup KEK
              │                │
              ▼                ▼
          Database DEK      Backup DEK
              │
              ▼
        encrypted database
```

Some of those keys may never leave the HSM. Others may be encrypted ("wrapped") and stored outside it.

The fundamental principle is:

> **Only the lowest-level working key needs to be available to the component doing bulk encryption. Higher-level keys can remain permanently inside the HSM.**

This arrangement also makes **key rotation** much easier. You can replace a KEK without necessarily decrypting and re-encrypting terabytes of database data: the DEKs can simply be re-wrapped under the new KEK. AWS specifically identifies this as one of the advantages of envelope encryption. ([AWS Documentation][6])

So your intuition is essentially correct: **the ultimate root of trust is normally hardware-protected, and the system builds a hierarchy downward from that root rather than distributing the master key to every database server.**

[1]: https://docs.aws.amazon.com/kms/latest/cryptographic-details/crypto-primitives.html?utm_source=chatgpt.com "Cryptographic primitives - AWS Key Management Service"
[2]: https://docs.aws.amazon.com/kms/latest/developerguide/data-protection.html?utm_source=chatgpt.com "Data protection in AWS Key Management Service - AWS Key Management Service"
[3]: https://docs.aws.amazon.com/prescriptive-guidance/latest/aws-kms-best-practices/about-kms-keys.html?utm_source=chatgpt.com "About AWS KMS keys - AWS Prescriptive Guidance"
[4]: https://docs.aws.amazon.com/kms/latest/developerguide/data-keys.html?utm_source=chatgpt.com "Generate data keys - AWS Key Management Service"
[5]: https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/key-controls?utm_source=chatgpt.com "Key management controls | Microsoft Learn"
[6]: https://docs.aws.amazon.com/kms/latest/developerguide/kms-cryptography.html?utm_source=chatgpt.com "AWS KMS cryptography essentials - AWS Key Management Service"

