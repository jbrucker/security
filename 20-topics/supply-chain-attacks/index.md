---
title: Software Supply Chain Attacks
---

A way to attack software is to attack some part of the software "supply chain",
including the build process and things the software depends on (dependencies).

Some kinds of supply chain attacks:

1. Exploit an existing vulnerability in a dependency.
   - some people don't consider this a "supply chain attack"
2. Gain control over a dependency and implant a vulnerability via a fake update.
   Common vulnerabilities are things that allow remote code injection or exfiltration of senstive info (e.g. security credentials).
3. Typo squatting.  Create a dependency with a name that's similar to a (commonly used) dependency, and wait for developers to accidentally mistype the dependency name.  
4. Dependency confusion.  See below for details.
   - In 2021 this is vector is being widely exploitly.
4. Compromize the developer's machine and implant malicious code.
5. Compromize the build system and implant malicious code.


### Python Typo Squatting

How to do it:

1. find some commonly used package, such as `python-decouple`.
2. download the source code and implant an exploit. `python-decouple` is used to read sensitive (secret) data from a file or environment, so a good exploit would be to send all the data you see to your own server.
  - Hint: can use DNS to exfiltrate data and avoid firewalls?
3. create a new package named (say) `python_decouple` or `pythondecouple` or `decouple`.  What the heck -- use all three!
4. add your package to PyPI (Python Package Index) used by `pip`.
5. wait for someone to add your package into their app and use it. Collect their secret data!

[Malicious packages found to be typo-squatting in Python Package Index](https://snyk.io/blog/malicious-packages-found-to-be-typo-squatting-in-pypi/), in 2019 two malicious packages were found in PyPI:
- `jeIlyfish` (should be `jellyfish`), was on PyPI for over a year before being discovered
- `python-dateutil` (should be `dateutil`), related package installs `jeIlyfish`.


Both packages steal SSH and GPG keys from infected machines.

CCleaner Attack: attackers infected the network used to develop and distribute CCleaner, and used it to infect updates to the CCleaner utility.  The malicious code was downloaded to 2.27 Million computers.

The malicious CCleaner then downloaded a second stage payload, but only to computers on target networks belong to 12 companies -- including Asus, Fujitsu, Intel, Samsung, and Sony.

<https://arstechnica.com/information-technology/2017/09/ccleaner-malware-outbreak-is-much-worse-than-it-first-appeared/>


[Python Typosquatting for Fun not Profit](https://medium.com/@williambengtson/python-typosquatting-for-fun-not-profit-99869579c35d) on Medium.com.  
 - Author found 10,000 packages on pypi that could be squatted by removing a hyphen or underscore from the name.  

Does this work?  The author created some benign typo-squatting packages on PyPI, and observed the following number of downloads:
| Package       | Downloads |
|:--------------|----------:|
| talib         | 81,432 |
| scikitlearn   | 73,702 |
| mysqlconnector| 25,846 |
| opencsvpython | 23,256 |
| pyqt5tools    | 17,108 |
| pythonjsonlogger | 13.945 |


How to avoid this?

1. Use Github dependabot to check your project for vulnerabilities.
2. `snyk.io` has a free tool to check dependencies, including typo-squats.

## Attacks on Developer Accounts

In 2019, the popular `rest-client` Ruby gem would fetch code from pastebin.com to steal sensitive information from a victim machine, then install software so the attacker could download and run apps on the machine. The attecker used this to run crypto-mining software.  The infected gem was downloaded 1,061 times.

How did hackers create the malicious `rest-client` gem?

They guessed (or stole) the (weak) RubyGems account password of gem developer Mathew Manning, who wasn't actively using the account and had an old password. Then they could create and upload the modified gem.



## Dependency Confusion

`pip` (Python), `npm` (Javascript), `gem` or `homebrew` (Ruby) are tools to download and manage 3rd party add-ons and libraries used in software development.
For Java, the most popular tools are Maven, Gradle, and Ivy.

These apps download dependencies from well-known registries or from designated (private) locations.  Many Javascript apps use custom libraries that are retrieved from a company's private registry.
But what happens if a dependency is found in more than one registry?

In 2020, Justin Gardner found the following code in a `package.json` file that was used by PayPal (they exposed it on Github, perhaps by mistake):

```javascript
"dependencies": {
  "express": "^4,3.0",
  "dustjs-helpers": "~1.6.3",
  "continuation-local-storage": "^3.1.0",
  "pplogger": "^0.2",
  "auth-paypal": "^2.0.0",
  "analytics-paypal": "~1.0.0"
  }
```
The last three packages have names that **did not exsit** on any public npm registry at that time.  Clearly they are Paypal internally developed packages.

Researcher Alex Birsan saw this (and others) and other well-known apps using private packages, and wondered what would happen if he created a package in a **public registry** with the same name?  
He discovered many non-public packages used in Javascript apps by looking at the code being sent to the client's web browser, including private packages for Apple's authentication system.

After finding **hundreds** of such private packages,
he created public packages with the same names that contained a post-install script to notify him when one of his fake packages was downloaded and installed.

It worked! He found over 35 organizations (including PayPal) were vulnerable to having fake
Javascript packages downloaded and used instead of their own private packages.

He called this attack method "Dependency Confusion".  It could be used by 
hackers to create backdoors, exfiltrate secret information, or remotely
execute code.

He was also able to attack Ruby on Rails application this way.
For the e-Commerce giant *Shopify* he created a fake version of their internal `shopify-cloud` gem, and it was downloaded and used by Shopify!  When he notified Shopify of this problem, they fixed it within 1  day and awarded him a $30,000 bug bounty.

For Python, `pip` it used to install required dependencies using either:
```
pip install package_name
```
or
```
pip install -r requirements.txt
```

If an application uses code from both the public PiP regitry and a private registry, you can enter:
```
pip install --extra-index-url some_url  -r requirements.txt
```
In this case, what if a package is found in **both** the "extra" index and the PiP public idnex?  By default, PiP will install the package with the **highest version** number.  So, if a hacker knows the name of some private package, he can easily cause his own package (uploaded to the public pip index) to be used instead.

Matt Austin at Contrast Security demonstrated that he could use Dependency Confusion to attack Microsoft, by creating public packages with the same names as packages in Microsoft's internal (private) repository.  

In particular, he was able to corrupt the build of **Microsoft Teams**, which uses Javascript.  The Teams software includes a file that lists its internal dependencies. He was able to create a trojan package and have the Teams build server use it!

Details in: 
<https://www.contrastsecurity.com/security-influencers/contrast-labs-reveals-dependency-confusion-vulnerability-in-microsoft-teams>

<https://arstechnica.com/information-technology/2021/02/supply-chain-attack-that-fooled-apple-and-microsoft-is-attracting-copycats/>

Dependency Confusion was the topic of episode 807 of the "*Security Now*" podcast.  You can use any podcast app to get "Security Now", or read a written summary here:
<https://www.grc.com/sn/sn-807-notes.pdf>

Episode 809 of "*Security Now*" had some updates to the Dependency Confusion problem.  
Sonatype (security firm) found that Dependency Confusion was being used to target Amazon, Zillow, and Slack. Some of the trojan packages exfiltrate a user's `/etc/shadow` file (contains encrypted passwords) and bash history file (history of commands he has run).
