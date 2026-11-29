== Phone Security

Mobile phones are key to personal security.  Consider:

- phones are "trusted" for identity verification. If you forget a password, you can reset it after receiving an SMS on your phone.  2FA also uses an SMS or TOTP app on your phone.

- in Thailand, the mobile phone is central to personal banking and funds transfer. Many banks no longer offer a web application to access your account.  The only choices are mobile app or ATM (or go to the bank).

=== Key Issues

1. Is the network to which the phone connects secure?  Has it been compromised or tapped?
    - the underlying SS7 protocol has almost no security.
    - some form of wiretap may exist

2. The phone's own identity can be stolen using a SIM-jacking attack.

3. Has the phone been compromised?  Such as malware obtaining root access, a malicious keyboard app that steals everything you type, a screen overlay, or malicious upgrade to a valid app.

How can you know that the phone is secure?  

How to verify that the phone and network are secure?

=== Attacks on Phone Networks



== Android Security

See the "Android Security Paper", updated annually.

- [Trusted Execution Environment](#trusted-execution-environment)

=== Trusted Execution Environment

The TEE is an isolated processing environment on the device's processor,
that runs a security OS (Trusty) separate from the Android OS.
Its purposes are:

- securely manage cryptographics keys: generate, store, and apply them. The private keys **never leave the TEE**.  Instead, Android apps use the TEE API to request encryption or decryption.
- verified boot: cryptographically verify the bootloader, kernel, and system partition during boot. Check that each (a) comes from a trusted source, (b) has not been altered.
- file-based encryption (phone encryption)
- Trusted UI. A hardware-protected UI used for critical transactions outside the Android OS.  Typically used to display a prompt asking the user to confirm their intention to perform a transaction, e.g. bank transfer.
