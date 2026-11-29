---
title: Word Press Supply Chain Attacks
---

In the past few years there have been many attacks 
on WordPress sites via infected, pirated, or buggy WordPress plugins.
[WordFence describes why][wordpress-supply-chain-attacks] WP plugins are a good way to infect systems:

1. WordPress powers roughly 30% of all web sites on the Internet
2. The wordpress.org plugin directory doesn't scrutinize plugins much
3. Many WP sites are managed casually, so its easy for malicious updates to go unnoticed
4. The plugin repository contains many abandoned plugins. This provided opportunity for a bad actor to take control of them.

## Examples

### Captcha plugin on over 300,000 web sites

The "Captcha" plugin was a legitimate and popular plugin, 
that was *sold to a new party* in September 2017.
After that, the plugin was modified to download code
that allows a remote user to gain "admin" access to the WordPress site.

WordPress.com removed the plugin from its site, but many sites
had already installed the malicious plugin.

[Details on WordFence.com](https://www.wordfence.com/blog/2017/12/backdoor-captcha-plugin/) include how the malicious code worked.

### Hacked Coronavirus Plugins

Legitimate Coronavirus plugins such as "COVID-19 Cornoavirus Live Map",
"Coronavirus Spread Predictions Graphs", and "Covid-19" have been
infected with the WP-VCD.

The WP-VCD malware performs several actions:

* display popups and perform redirects that generate revenue for the hackers
* add (possibly) malicious ads to site -- hackers get revenue from ads
* injects a backdoor into the `functions.php` file of every "theme" installed on the site, enabling it to receive instructions for a "C2" server
* after infecting a site (by adding backdoors) it navigates upward then laterally down the directory tree of the server looking for other WordPress sites to infect.

* [Malware Distributed via Pirated Coronavirus Plugsin](https://www.bleepingcomputer.com/news/security/wordpress-malware-distributed-via-pirated-coronavirus-plugins/) article on bleepingcomputer.com.
* [Detailed Description of WP-VCD][wp-vcd-whitepaper] PDF at WordFence.com. Section 2 describes how the malware works -- it's interesting!


### "Response Menu" Plugin Vulnerabilities

The Response Menu plugin, with over 100,000 active installs, was found to
contain 3 vulnerabilities. 

One of them let an authenticated attacker can upload arbitrary files to achieve remote code exuction.
It received a CVSS score of 9.9 (out of 10) -- pretty bad.

This is a different form of "supply chain attack" -- it exploits an existing vulnerability instead of creating one.

### WP-VCD Infected Trojans

WP-VCD also infects sites that install free versions paid plugins.

1. Hackers infect the code of a popular paid plugin
2. Hackers post the infected plugin on the web in a search-friendly form
3. WordPress site devs find the plugin using Google search and download it

![eduma plugin free download](eduma-plugin-free-download.png)

The first 3 search results are all trojans.

This is described in the [whitepaper by WordFence][wp-vcd-whitepaper].

The WordFence paper (above) describe

### 

## How to Protect a WordPress Site

1. (Obvious) Carefully study the authorship and distribution of any WordPress plugin before using it. You can also use the next two suggestions for this.
2. Use [WordFence](https://wordfence.com), a WordPress firewall and security scanner, which has free and "premium" versions.  Check their website for security notices.
3. Upload your WordPress plugin code to [virustotal.com](virustotal) for a security scan.

## DevOps Security for WordPress Security

Basic "dev" practices that apply to any language:

* install plugins only from known good sites
* scan the plugin code. For PHP, you can upload plugins to virustotal.com
* minimize number of plugins you use
* design your app to limit the privilege of plugin code ("*least privilege*") when possible
* keep your WP version and plugins up-to-date. Don't deploy it and forget about it!

"Ops" practices:

* maintain log files that the WP code cannot directly modify; the app writes to logs (e.g. via syslogd or just writing to the standard out) but is not aware of where the log data goes and lacks privilege to edit it
* use a log file scanner to look for suspicious activity
* run any WordPress site on an isolated virtual machine with no (or minimal) access to the rest of your network
* Employ a firewall and especially use
  - request filtering for known bad IPs and suspecious content
  - egress filtering to limit outbound content

Beyond the basics:

* For a commercial site, consider buying a license to WordFence
* Host your site on WordPress.com, so that WordPress constantly updates the underlying software for you.  Other WP hosting providers also provide this service.
* If you sell or distribute a WordPress application, maintain a contact list for your customer(s) and quickly alert them of known issues



[virustotal]: https://www.virustotal.com
[wordpress-supply-chain-attacks]: https://www.wordfence.com/blog/2018/01/wordpress-supply-chain-attacks/
[wp-vcd-whitepaper]: https://www.wordfence.com/wp-content/uploads/2019/11/Wordfence-WP-VCD-Whitepaper.pdf
