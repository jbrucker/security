---
title: Github Security
---

Github is proactively scanning repos for security issues.

When I `pushed` an update to my Github Pages docs (just markdown file, no code)
I got this message:

```
$ git push
Enumerating objects: 15, done.
...
Total 8 (delta 6), reused 0 (delta 0), pack-reused 0
remote: Resolving deltas: 100% (6/6), completed with 6 local objects.
remote: 
remote: GitHub found 15 vulnerabilities on jbrucker/security's default branch 
        (1 critical, 1 high, 11 moderate, 2 low). 
        To find out more, visit:
remote:      https://github.com/jbrucker/security/security/dependabot
```

The **critical vulnerability** referred to `vite` (indirect dependency)

https://github.com/jbrucker/security/security/dependabot/15

## How to Check For Vulnerabilities in `npm` packages

Run:

```shell
npm audit
```

Example output:

```
5 vulnerabilities (2 low, 2 moderate, 1 critical)

(details of vulnerabilities)
```


