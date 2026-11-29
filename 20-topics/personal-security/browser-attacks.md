---
title: Browser-based Attacks
---

Security experts recommend the use of a password manager,
but *25% of new malware targets credentials in password stores*,
according to
[Picus Security](https://https://www.picussecurity.com/resource/press-release/the-rise-of-perfect-heist-attacks).

One effective attack technique is **polymorphic browser extensions**.
A browser extension *replaces* and *immitates* another browser extension.

To do this, the extension needs specific permissions:

- **Chrome & Chromium-based Browsers**: the `Manage apps, extensions, and themes` permissions is used.  This permission grants access to the `chrome.management` API, which extensions should not need.
  - Chrome Internal URLs to check and clean your browser:
    - `chrome://settings/security

- **Firefox**: the dangerous permissions are in the [`management` API][firefox_management]

[firefox_management]: https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/management

Reference:
- [Your Browser is Under Attack](https://www.zdnet.com/article/your-password-manager-is-under-attack-and-this-new-threat-makes-it-worse-how-to-defend-yourself/) ZDNet, 2025-05-12. Not much depth, but has links to other sources.


## Did You Ever Use Any of These Malicious Chrome Extensions?

[33 Malicious Chrome Extensions][malicious extensions] on the Chrome Store! Found to have stolen data from at least 2.6 Million devices.

If you had one of them, some personal data may have been exfiltrated.

> Note: if you like "Reader View", try Firefox. It is built-in.


[malicious_extensions]: https://arstechnica.com/security/2025/01/dozens-of-backdoored-chrome-extensions-discovered-on-2-6-million-devices/
