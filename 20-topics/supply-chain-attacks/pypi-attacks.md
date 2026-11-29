---
title: Supply Chain attack on PyPI repositories
---

A package named Colourama (typo-squat of the popular "Colorama" package)
was downloaded 171 times. Colorama was (at the time) one of the top-20 downloaded packages on PyPI.

Colourama contained legitimate code copied from the Colorama package,
but also contained malicious code to install VSScript code to modify
the user's clipboard on Windows systems. 
The code is just like the malicious Ruby Gems.
If the user copies a bitcoin wallet address to the clipboard, the
code replaces it with an attacker's wallet address.

<https://arstechnica.com/information-technology/2018/10/two-new-supply-chain-attacks-come-to-light-in-less-than-a-week/>
