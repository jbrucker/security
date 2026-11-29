---
title: Supply Chain Attacks on Ruby Gems
---

## Malicous Gems to Steal Bitcoin Transfers

In December, 2020, two malicious Ruby Gems were found to be
hijacking users' clipboards on Windows.  If the user copies
a Bitcoin address to the clipboard, the malware replaces
it with a Bitcoin wallet address belonging to the attacker.

Since users often copy and paste cryptocurrency addresses
(long hexadecimal strings) and may not carefully check if the
strings are same, this enables the hacker to receive the Bitcoin transfer.

The user may not even notice the theft for some time, since it 
takes minutes for new transactions to
be added to the blockchain, and more time before the user learns
that the recipient didn't receive the transfer.
Bitcoin transfers are not reversable, so the user has not much
chance of recovering his lost Bitcoin.  

The attack infected 

* `ruby-bitcoin-0.0.20.gem`, a bitcoin library, 
* `pretty_color-0.8.1.gem`, a library for colorizing string

### How `pretty_color` Works

The `pretty_color` gem contains legitimate code to colorize strings,
taken from a trusted open-source component named "colorize", including
a description how to use the gem.
The file `version.rb` contains obfuscated code that creates and runs
a VBScript `the_Score.vbs`.

This VBScript does:

1. Creates another VBScript at `%PROGRAMDATA%\Microsoft Essential\Software Extensions.vs`.
2. Adds the "Software Exteions.vbs" to the registry so it runs each time the system boots.
3. The new script checks the clipboard every second for a Bitcoin address. If one is found it replaces it with attacker's wallet address.


Ref: [Sonatype Blog Post](https://blog.sonatype.com/rubygems-laced-with-bitcoin-stealing-malware), and
[2 RubyGems laced with cryptocurrency malware taken down](https://blog.sonatype.com/rubygems-laced-with-bitcoin-stealing-malware) on Bleepingcomputer.com


## 760 More Malicious Gems (Mostly stealing Bitcoin transactions)

Tomislav Malijic at Reversinglabs.com discovered 760 malicious Ruby Gems in the RubyGems public repository. (April 2020)

They monitored the RubyGems public repository (over 158,000 gems) for new submissions.  They downloaded interesting new submissions and ran them through their own threat detection system.

One common attack was a file named `aaa.png`, used to disquise an executable as an image file.  This appeared in 700 malicious gems.

Two authors were found to be submitting a lot of malicious gems:

![Two attackers on RubyGems](ruby-gems-malicious-authors.png)

The `atlas-client` gem is typo-squatting, and it seems to have worked!

![atlas-client typo-squatting](typo-squatting-ruby-gem.png)

How does it use `aaa.png`?

The gem contains an extconf.rb script, that is run via Rubys extensions mechanism.  Can you figure out what this script does?

![extconf.rb-script](extconf.rb-script.jpg)


[Mining for malicious Ruby gems](https://blog.reversinglabs.com/blog/mining-for-malicious-ruby-gems) article on Reversinglabs.com describes the details, including the contents of the extracted `a.exe` file that contains code used to monitor and modify the Windows clipboard.

## Taking Over a Ruby Gem

"[How to Take Over a Ruby Gem](https://mensfeld.github.io/taking-over-a-gem/#/1)" presentation by a security researcher. Shows how **just installing a gem** can take over a machine.


