---
topic: Database Encryption
---

An **encrypted database** is a database in which some or all of the data is stored in encrypted form on persistent storage. The important point is that encryption normally protects the **stored representation** of the database; the database engine generally works with plaintext internally while executing queries.

### Basic operation

A simplified flow looks like this:

```text
Application
    │
    │ SQL query / data
    ▼
Database engine
    │
    │ plaintext pages in memory
    ▼
Buffer/cache
    │
    │ encrypt on write
    ▼
Encryption layer
    │
    │ ciphertext pages
    ▼
Disk / SSD
```

On a read, the process is essentially reversed:

```text
Disk / SSD
    │
    │ ciphertext pages
    ▼
Encryption layer
    │
    │ decrypt
    ▼
Buffer/cache in RAM
    │
    │ plaintext
    ▼
Database engine
    │
    ▼
Application
```

The exact architecture varies considerably between database systems.

## When encryption and decryption occur

Consider a database page containing several records.

### Writing data

Suppose an application executes:

```sql
UPDATE accounts
SET balance = 1500
WHERE account_id = 42;
```

Typically:

1. The database engine modifies a **plaintext copy** of the relevant page in its memory buffer.
2. At some point the modified page must be written to persistent storage.
3. The encryption layer encrypts the page.
4. The encrypted page is written to the database file.

Thus, the database file on disk contains something resembling:

```text
Database page:
   [ciphertext][ciphertext][ciphertext]...
```

rather than the actual records.

### Reading data

For:

```sql
SELECT balance FROM accounts WHERE account_id = 42;
```

the database engine needs the relevant page.

1. The database reads the encrypted page from storage.
2. The encryption layer decrypts it.
3. The resulting plaintext page is placed in the database's memory/buffer cache.
4. The database engine searches the page and returns the result.

Consequently, **database indexes, query processing, joins, sorting, etc. normally operate on plaintext**.

This is an important distinction from technologies such as fully homomorphic encryption, where computation can theoretically be performed on encrypted data.

---

## Three different meanings of "encrypted database"

It is useful to distinguish three approaches.

### 1. Full database/storage encryption

The database engine or an underlying storage system encrypts essentially the entire database.

For example:

```text
             RAM                         Storage
       ┌─────────────┐              ┌─────────────┐
SQL →  │ DB engine   │              │  encrypted  │
       │             │◄────────────►│ database    │
       │ plaintext   │              │             │
       └─────────────┘              └─────────────┘
```

This is often called **transparent database encryption (TDE)** when implemented by the database system.

It protects against someone obtaining the database files, disk, or backup files.

It generally **does not protect against an attacker who can access the running database process**, because the database necessarily has plaintext data in memory.

---

### 2. Filesystem/block-device encryption

The database itself may be completely unaware that encryption exists.

For example:

```text
Database
   │
   ▼
Filesystem
   │
   ▼
Encrypted block device
   │
   ▼
SSD
```

Linux systems can use mechanisms such as LUKS/dm-crypt for this.

From the database's perspective, it is simply reading and writing normal files. The filesystem/block layer encrypts the blocks before they reach the physical storage device.

This is often very effective because **the database requires no modification**.

The security boundary is somewhat different, however. Once the encrypted volume is unlocked, the database files are accessible normally to processes that have the appropriate filesystem permissions.

---

### 3. Column/field-level encryption

Sometimes only particular values are encrypted:

```text
account_id | name       | credit_card_number
-----------+------------+--------------------
123        | Alice      | [encrypted value]
124        | Bob        | [encrypted value]
```

Here the application or database extension encrypts individual values before storing them.

For example:

```text
Application
     │
     │ plaintext credit-card number
     ▼
Encryption
     │
     │ ciphertext
     ▼
Database
```

On retrieval:

```text
Database
     │
     │ ciphertext
     ▼
Application
     │
     │ decrypt
     ▼
Plaintext
```

This provides stronger protection against some database compromises, but has significant consequences for querying and indexing.

For example, an encrypted credit-card number generally cannot be searched using an ordinary index in the same way as plaintext data.

---

# What happens to performance?

Encryption introduces computational work, but the performance impact depends strongly on **where encryption is performed and what is being encrypted**.

Modern CPUs make bulk symmetric encryption relatively inexpensive.

For example, AES has hardware acceleration on most modern x86-64 and ARM processors. Consequently, encrypting a database page can be substantially cheaper than the cost of actually reading or writing that page to an SSD.

The performance picture is therefore roughly:

```text
                    Database workload
                           │
              ┌────────────┴────────────┐
              │                         │
        CPU-bound workload        I/O-bound workload
              │                         │
        encryption may be          encryption may have
        noticeable                relatively little
        overhead                  overall effect
```

### Sequential/bulk I/O

Encryption can often be performed at very high throughput.

If an SSD can process, say, several GB/s but the CPU can encrypt tens of GB/s using hardware acceleration, encryption may add relatively little latency compared with the storage operation.

### Random I/O

Database workloads frequently perform relatively small reads and writes.

Here the overhead can be more noticeable because each operation may involve:

* locating a page,
* reading it,
* decrypting it,
* processing it,
* encrypting it when modified,
* writing it back.

Nevertheless, database caching often greatly reduces this effect.

---

# The buffer cache is particularly important

Database systems normally maintain a large **buffer pool/cache in RAM**.

Suppose a page is read once:

```text
SSD
 │
 │ encrypted
 ▼
decrypt
 │
 ▼
RAM buffer
 │
 │ plaintext
 ▼
many subsequent queries
```

The page does **not necessarily get decrypted for every query**.

If 10,000 queries access the same page while it remains in the buffer cache, the database can operate on the already-decrypted page.

This means the encryption overhead is often associated primarily with **page movement between persistent storage and memory**, rather than with every SQL operation.

---

# Encryption can actually change the I/O characteristics

Encrypted data normally has approximately the same size as the original data.

For a well-designed encryption mode:

```text
plaintext page:   16 KB
encrypted page:   approximately 16 KB
```

There may be a small amount of additional metadata, such as authentication tags or initialization vectors/nonces.

So database encryption generally does **not** have the huge storage expansion associated with some forms of encoding.

However, encryption can affect:

* write amplification,
* page layout,
* compression,
* deduplication,
* caching,
* backup compression.

For example, **encrypted data is essentially random-looking**, so it does not compress well.

If the database normally stores compressed data and encryption occurs afterward:

```text
plaintext
   ↓
compression
   ↓
compressed data
   ↓
encryption
   ↓
encrypted data
```

compression works well.

If encryption happens first:

```text
plaintext
   ↓
encryption
   ↓
ciphertext
   ↓
compression
   ↓
little compression benefit
```

the compression algorithm has very little structure to exploit.

---

## What encryption does *not* normally hide

Full-database encryption generally protects the **contents**, but not necessarily all metadata.

An observer may still be able to determine things such as:

* database file size,
* when the database is accessed,
* how much data is being read/written,
* sometimes the database's structural metadata,
* network traffic patterns if communication isn't separately encrypted.

And once the database is running and unlocked:

```text
                    Running database
                           │
       ┌───────────────────┼───────────────────┐
       │                   │                   │
    plaintext           indexes             query results
     pages               plaintext            plaintext
       │
       ▼
      RAM
```

An attacker who has sufficiently privileged access to the database process or its memory can potentially obtain plaintext.

This is why **encryption at rest** is fundamentally different from **encryption in transit** and from techniques designed to protect data while it is being processed.

---

## Encryption keys are a separate issue

The database needs a key to decrypt its data.

A simplified system might look like:

```text
                    Key
                     │
                     ▼
Application ──► Database ──► Encryption ──► Disk
                    ▲
                    │
              encrypted pages
```

A more sophisticated design uses **key encryption keys (KEKs)** and a key-management system:

```text
             Key Management System
                       │
                 database key
                       │
                       ▼
Application ──► Database Engine ──► encrypted storage
```

The security of an encrypted database therefore depends not merely on the encryption algorithm but also on **where the key is stored and when it is available**.

If an attacker steals both:

```text
database files + encryption key
```

database-at-rest encryption provides little protection.

---

### Overall performance impact

For modern systems, a reasonable generalization is:

| Operation                              | Encryption impact                                    |
| -------------------------------------- | ---------------------------------------------------- |
| CPU-intensive query using cached data  | Usually very small for TDE                           |
| Large sequential I/O                   | Usually small with hardware acceleration             |
| Random database I/O                    | Small to moderate                                    |
| Very high I/O throughput               | Potentially measurable                               |
| Individual field encryption/decryption | Can be substantial                                   |
| Searching encrypted fields             | Potentially very substantial                         |
| Compression after encryption           | Usually poor                                         |
| Database entirely in RAM               | Little/no storage-encryption overhead during queries |

The key concept is therefore:

> **With ordinary database-at-rest encryption, the database computes on plaintext in memory and encryption/decryption occurs primarily at the boundary between memory and persistent storage.**

That is why encryption can provide strong protection against theft of database files while often having a relatively modest performance cost.

