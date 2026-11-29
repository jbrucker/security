

## Security Issues

When designing or implementing security for a distributed system,
consider these issues (which are mostly absent in single servers).

### Consistency of Data

Requires propagation of changes to data.

### Timing Attacks on Concurrency

*Time-of-check to time-of-use*: there is a gap between when a resource is checked
and when it is used or updated.  Hackers look for ways to exploit this.

Credit card fraud and bitcoin double-spend have used TOCTTOU in the past.

### Locking and Deadlock



### Network Time Protocol (NTP)

Many concurrency protocols rely on all participants having (nearly) the same time.

Kerberos and other authorization protocols are time-based.

Auth tokens and TLS certs have an expiry. For TLS, its gradually being shortened to 45 days.

Payment devices

There are known attacks on NTP servers, including denial of service and MITM.
So, your security design should consider *secure time*.

## Trust and Resilience

Services need to be *fault tolerant*.  Even non-distributed systems must deal with "faults".

Def: a *fault* may result in an *error* (incorrect state) that may cause a *failure*.

Kinds of faults:
- hardware errors
- software errors
- unavailable services, e.g. unreachability
- malicious services

## Naming and Identity

We assign a *name* to a principal, whereas an *identity* is something that *uniquely identifies*
the principal.

For a person, your name is not unique. Even if it is unique, you might *change* your name.
So using your name (only) to identify you as owner of some property can create problems in
both proving your ownership (after change of name) or impersonation.

Your Thai National ID number is a more reliable identity.  To guarantee uniqueness, we have
a single authority that assigns IDs. That authority must have a mechanism in place to ensure
the same ID is not issued twice. Since people may register a new birth for a TNID at many
places, its a distributed system -- how to ensure no duplicate assignments.

Homework: Can a TNID be *revoked*?  What is the mechanism?

Many errors result from misusing a name as an identity.

### Other Problems with Names

- Person can have more than one name. People born in Hong Kong have both an English name and Chinese name.
- Multiple Representations: passports have names written in the English alphabet.  Thai names, Chinese names, etc., must be romanized.  The romanization scheme can lead to inconsistencies.
- National Differences. In many Asian countries the surname comes first.

### Why do Name Issues Matter?

A name is often used as a second factor to confirm identity (to reduce errors).

A bank wire transfer requires:

- receiving bank ABA number
- receiving bank name (to catch errors in ABA number)
- recipient account number (account ID)
- recipient account name (to catch errors in account ID)

If the account name or bank name is specified inconsistently, the transfer may fail.

Example: you want to send an international wire to ธนาคารกรุงศรีอยุธยา but you must specify
the bank name in English.  What name should you use?

### SWIFT

SWIFT (Society for Worldwide Interbank Financial Telecommunication) is a cooperative based in Belgium. 
It provides a universal language and a secure channel for over 11,000 institutions 
to exchange financial messages. SWIFT itself does not transfer funds. Rather, it is used to transmit
payment instructions between member banks, who then perform the transfer through transactions 
at "correspondent banking relationships".

For a cross-border payment, the sending bank transmits a standardized message (such as an MT103 for a customer payment) over the SWIFT network to the receiving bank. The actual funds are then debited and credited through the banks' correspondent accounts. The network is designed for high reliability, reporting 99.999% uptime in 2024, but not especially secure.

SWIFT is a distributed, member-based system. There is no central authority to enforce security
standards, so fraud is possible at many points.  The weakest point is poor security at member banks,
which is how the 2016 theft of $81 Million from a Bangladesh bank occurred.
If your SWIFT transfer is defrauded, there is no guarantee you'll get your money back.

In 2026, SWIFT proposed to add additional data to transfer instructions, including:

- city, state/province, and country of parties
- telephone number of parties

but in October they balked and pushed the Nov 1, 2026 effective date off into 2027.

