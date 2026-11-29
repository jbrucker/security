## System Monitoring, Intrusion Detection, and Alerting

> I want to analyze and monitor a Linux server or desktop for potential security issues, unusual or suspicious network activity, server health, and application health & status. Especially for applications with exposed ports such as an http service, ssh service, database service, and other common network-facing services. 
> What are the best applications for this? Please include common components such as log filtering, log summary and storage, analysis, notifications, and a graphical interface or CLI.


There isn't a single "best" application because this problem spans several categories:

1. **Host monitoring** (CPU, RAM, disk, services)
2. **Security monitoring** (intrusion detection, malware, configuration changes)
3. **Log collection and analysis**
4. **Network monitoring**
5. **Alerting and dashboards**

The most effective solutions combine several specialized tools rather than relying on one monolithic application.

For an individual Linux server or a small number of servers, I would recommend one of these approaches.

| Need                    | Best Choices                                    |
| ----------------------- | ----------------------------------------------- |
| Host monitoring         | Netdata, Zabbix Agent, Prometheus Node Exporter |
| Log management          | Loki + Grafana, Graylog                         |
| Security monitoring     | Wazuh, OSSEC, Falco                             |
| Network monitoring      | Zeek, Suricata                                  |
| File integrity          | AIDE                                            |
| Rootkit detection       | rkhunter, chkrootkit                            |
| Vulnerability scanning  | OpenVAS (Greenbone)                             |
| Port/service monitoring | Uptime Kuma, Nagios, Zabbix                     |
| Notifications           | Alertmanager, Grafana, Wazuh                    |

Below are the major options.

---

# 1. Wazuh (Overall security monitoring)

This is probably the closest thing to an "all-in-one" Linux security monitoring system.

![Image](https://images.openai.com/static-rsc-4/0nWJ-1BftEUt68shozVQBwHhmPpIfsOo2xOTpJ7JifmB8Z2ImgZB8PSfzqSHKXR-WS9A5mOYixGX5E0JQeB2fLuDKjVbV6BMElmJKXgRlg4m85UfYJwUlU-sCdtjNOO4RYO6gUknc-wykHT6DMuS32ZKrT7WmWHlp5WracsR3c8g08oNTBk3d1MmDVm5wV0V?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/28eRzuGX8D4zUOFrW8XJBj6261YNvTZGt2Sw06Ga66yVr5bJo5ntN2XRI4PSNFdmmE3oEWNbwtry-bwy7J5_X-_22nBu62NQ88yO0H2YKuK1COzl5bTdpMiwHxgjq7nDkwx4YTFvPsNw1O4DJcUnUTGLrVsY_weLGyTshYMMFR94k4s5vQkdGTvnjDJYkx-h?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/IoaWmAdEtKa-XhJeI790tyB3kV3G3zvFyGMnLAfXDHud2vco7l975IJh0vRQFZncihsHQqiRCAKFsL_WRM5H1HyZM7lQUcAfAbkWd6tjAv6v8UeXM-wYG2r59JhO0vpgfaeU6QO1Kr3AmTHWVPVC25HPurepG4HWJVmBF2LqwUjjKjseheWvkJwSfycJgweS?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/ytRN1BSsanqKsPhikGoLZs-Oxwp_pZRcBRi-TtVxQkDzXp1E-hqg151Dxtmc3Ssv59rDSCwT-oKGyL4CeXt_M_mzAsAtlaJDpBSvM5uE-WhRXMmUl9laJhtR_QkDhLCWu5XFEs_KUkCLPuRtCYWnV9EtkyWwrZL5AZzdGoZhV8Yc2fTa3VWL5gJ5UXoKr3Xl?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/Oz932pzLlkjJIcLol5SyD5RW1MEaG760pgIhECRkBNZh7FxWbfiwUYqiHITa39MkOKHb2Pdsr_8RPtVVNGrZYSHLb5E9oMg2Q2n3-JO6wHxPhfIqhiwrot5kkk3quy7F7cl483IYimM0y2gFKIC4cWtvEmkV4-JzFOzmZJ0cCFNelvD3KNYLdWT8Ld2Hy41E?purpose=fullsize)

## Features

* Security Information and Event Management (SIEM)
* Host Intrusion Detection (HIDS)
* Log analysis
* File integrity monitoring
* Rootkit detection
* Malware detection
* Vulnerability detection
* CIS compliance checks
* PCI compliance
* Docker/Kubernetes support
* SSH monitoring
* Apache/Nginx monitoring
* MySQL/PostgreSQL monitoring
* Active response (block IPs automatically)

It collects logs from

* syslog
* journald
* auditd
* Apache
* nginx
* sshd
* Samba
* MySQL
* PostgreSQL
* Docker
* Kubernetes
* custom applications

### Dashboard

Very polished.

Shows

* failed SSH logins
* brute-force attacks
* suspicious users
* privilege escalation
* new users
* modified system files
* CVEs affecting installed software

### Alerting

Supports

* email
* Slack
* Teams
* Webhooks
* PagerDuty

### Advantages

* Excellent for security
* Great dashboards
* Very mature
* Large community

### Weaknesses

Not intended as a replacement for Prometheus/Grafana for detailed performance metrics.

---

# 2. Grafana + Loki + Prometheus (Best monitoring platform)

This combination has become something of a standard stack.

![Image](https://images.openai.com/static-rsc-4/8TbHQGgYrFKa0-Pr71DiKwy4GVoFm-P-5FOMvnhlo6w1XqD4Zi8tXl8hfmEislnzM3qP10QCsJ9UN94mRuK3socdEHOkI1_vfggckzIBwAU7IDEtZKQa91fzVChgRR6cH9HevxLBIrknolDSx49-AxmG3YADMrsAEQNwfIMVMoEa8Z8r3XIKZ2lhg-cHUNNZ?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/tJJrDQS7h-UFk1lnUsGGg49JhG7uBu6pFUG8gbl0vgKfif26uwX04IklGcsQLQJVO4SRHwgrJYQvSplGAjTSv8U8IAMbxymEuQZuF4cY6Uu8Pc-kDVus_GPh8VuJQM1bg0ln08O7n39OhfVh67lx4sb2l09oGkjy_HrlkA7DMzFdaauLXc1kz9EkOL4-PIJ0?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/ZChKbyk6GDfa_7VW8gQhdZ6yV7QufyS4V5k88B0BzdrSgXsaqp18OGvw5EVJhyUlJg9Xc3Dl1raep5fQlt9d7ecvwl7yhhstukkFoJJxpjoE1vS7Gtg3lTL7yjLXjaoD9fJX1PgsZXKpfAqq4pLnlM0MbkiIC9fHtjXmr3bkKgeD64QFHLEbHOqUYzCgFWby?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/_ZI7JCWPa2k8iTdM1s_0w_ntTkLshfNBFy6l2CmViAOucF-FeIfCREUBdlI7te1Uw3BEAyds8s_IX6NId3affoG7mFOupEm9eMQwqoS2ko1QIqXfLc0jk4V9qhHybTq92-yq0zfKzWKgZU6PNiNOmuDzu6BvxyckfwkCJqwH-Bf1AS_SKpMMuBRd-iK0t1b5?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/G2dp4TXcjpiQE-aoEAQbphVD8Uo8tTpNGqjLYLjSkKQfHrR0dkxoIdnK6Nesa4W78a3Ba_Fid2z22M9FObITtPX90gR4YJr7mWSJt6qDh3Zp5ryU9MRQxG0QR1Ml3Jz3CJh5yZYvjz0Kx8O9luV0IVTl_rMAaUo2YbpFmcAEbZQS7ERrfOASiIgW6uek8aJ3?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/lpxCyHMZRdLTpxfoaW4sUvll7tp3cZ_9bPNGE_k6ArEf5BEE36jvhYOinjnYXxUw7iSKlo4ACbVC_RmmYJoRNBaxxho2yUYaFuhymzmdQ1IKTuseMTHbwuoU0l2GF34BtihJab072HV9OOGQryLuW_1LV9HZ24qyeJh6_uyTpsmEQB7Z3yyKlIEzjplD1nnK?purpose=fullsize)

Components:

## Prometheus

Collects

* CPU
* RAM
* filesystem
* network
* services
* exporters

Examples

* Node Exporter
* nginx exporter
* postgres exporter
* mysql exporter
* redis exporter

---

## Loki

Stores logs.

Advantages over Elasticsearch:

* much lighter
* less RAM
* simpler

Can collect

* journald
* syslog
* nginx
* Apache
* Docker
* ssh
* PostgreSQL
* MySQL

using Promtail or other log collectors.

---

## Grafana

Provides

* dashboards
* graphs
* log search
* alerts
* annotations

You can correlate

CPU spike

↓

SSH login

↓

Apache errors

↓

Database slowdown

on the same timeline.

Excellent for long-term trending.

---

# 3. Graylog (Excellent log management)

Graylog focuses primarily on logs.

It provides

* centralized logs
* fast searching
* dashboards
* alerting
* parsing
* extraction
* aggregation

Very useful if your primary interest is

* SSH logs
* Apache logs
* nginx logs
* auth logs
* audit logs

Compared to Loki

Advantages

* richer searching
* pipelines
* better parsing

Disadvantages

* heavier
* Elasticsearch/OpenSearch backend

---

# 4. Netdata (Best single-host dashboard)

![Image](https://images.openai.com/static-rsc-4/xyRirQZYGRFOuNSwqCp8RbmXZ19vIuzkTBdyPYG-wj5xVe1ebOIKCR0ynIIHWvSRpjE6T2r_PrvyHTZcnJkxXJniIb-mYKDPgdT0klt8Cz3nJhiXkyueACmNNABh7DfCLv6OHLXYsNhisBHBNJm7HtX6s5kGjA5AQTEAnWhavXp8V59wvjCuVt9jufRESe7b?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/AKJN7mM8129W3zB9B9EIzJjmL_iJtue0t3t27uldjmuGrVDQWo9jxMP6AkW4B3jZXpaIgfVbK32Zl4i1S2Earq8QpJd44sxt-DEYOOQtKVoLXIdDk9mE_8Bi-7JBUYE7PUX0Tj_xjZd8oDwd3cyyUPc2jN9GY6tTRN-YdH5CT_Qw--VwUikpD1bqVVXr-Fvc?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/_FZhkslcjkCWOMkGUyPClLLLMV01nbc8YnnD0ViIOyunrUw_0k-M2oI6mt8VQlwU3-CMOBst116IKh8BhEVKJqLahB1uZinaxwn6UBdcU31VvojMhYaVhl11kCsFuZ0LrxYw8D5rJQBRtxIQm_22dtJWwBQEzCmhhV82YC0TZEmGVQt2w7IoNB8hsNjNUoy7?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/lc42FJf53DeCFVE32qUcV36zGSvy0WX6YGKpi06Z0mFY0E8RlrDkUSjqoAeItUDqHR2S9QL3FLEJ9gOT_UCmYuca3hDUd7prvTymjGh8QCxIzVlyRfyr7_l2pAwY4uM9f1JR6Y7a3J1OdnXaIAjvZ3sVAJzN-qYYksBz2_iqi9lorRymViZmPHpOtUVUKCTI?purpose=fullsize)

![Image](https://images.openai.com/static-rsc-4/oN_mo0V8w8NA1Mr803azAM5MP-5qI3lx2MmpD1Igviqc5eHtcWJh-qQ13XalbGGk8hnS-0ek9BLNIxDv91RmX-ph6wG45MT9bixhWWXdAOKl5FYnEYI-fR6XCL-7VZ9zJ21N17DLCwVDvq6kLw8vGG7fLasdVn9OYXeoQ7aBJfJuczX7Xqw6nEjjWMAKbwkl?purpose=fullsize)

Install:

```
bash <(curl -Ss https://get.netdata.cloud/kickstart.sh)
```

Within minutes you have

* CPU
* RAM
* swap
* filesystem
* TCP
* UDP
* nginx
* Apache
* PostgreSQL
* MySQL
* Docker
* systemd services
* temperatures
* disk latency

Advantages

* almost zero configuration
* beautiful dashboard
* excellent troubleshooting

Weakness

Not a SIEM.

---

# 5. Zeek

Zeek monitors network traffic rather than host logs.

It records

* HTTP requests
* DNS
* SSL/TLS
* SSH
* SMB
* FTP

Examples

```
Host suddenly contacting Russia

Large DNS tunnel

Unusual SSH session

Data exfiltration

Beaconing malware
```

Excellent for incident investigation.

---

# 6. Suricata

IDS/IPS.

Looks for

* exploits
* malware
* suspicious packets
* attacks

Uses community rules.

Think of it as

```
Snort
+
modern engine
+
high speed
```

Often paired with Zeek.

---

# 7. AIDE

File Integrity Monitoring.

Detects

```
/bin/bash changed

/etc/passwd modified

/etc/ssh/sshd_config changed

systemd service modified
```

Very lightweight.

Excellent for servers.

---

# 8. auditd

Often overlooked.

Records

* executed commands
* privilege escalation
* file accesses
* SELinux events
* sudo
* authentication

Wazuh can ingest auditd logs.

---

# 9. Uptime Kuma

Very useful alongside security tools.

Monitors

* HTTP
* HTTPS
* SSH
* TCP
* ICMP
* Docker

Alerts when

* service down
* SSL certificate expires
* high latency

Simple and attractive UI.

---

# 10. OpenVAS (Greenbone)

Not continuous monitoring.

Instead it periodically scans

* open ports
* outdated software
* known vulnerabilities
* weak SSL
* insecure services

Excellent monthly or weekly.

---

# 11. Fail2ban

Not monitoring exactly, but very useful.

Reads

* ssh logs
* nginx logs
* Apache logs

Automatically blocks

```
SSH brute force

WordPress attacks

Repeated login failures

Bots
```

Very common on Internet-facing Linux hosts.

---

# Comparison

| Tool                        | Logs           | Metrics   | Security                             | Dashboard        | Alerts | Typical Scale              |
| --------------------------- | -------------- | --------- | ------------------------------------ | ---------------- | ------ | -------------------------- |
| Wazuh                       | Excellent      | Basic     | Excellent                            | Excellent        | Yes    | Small to enterprise        |
| Grafana + Loki + Prometheus | Excellent      | Excellent | Limited (depends on exporters)       | Excellent        | Yes    | Small to very large        |
| Graylog                     | Excellent      | No        | Moderate                             | Good             | Yes    | Medium to enterprise       |
| Netdata                     | Basic          | Excellent | Minimal                              | Excellent        | Yes    | Single host to small fleet |
| Zabbix                      | Good           | Excellent | Moderate                             | Good             | Yes    | Small to enterprise        |
| Nagios                      | Limited        | Good      | Limited                              | Basic            | Yes    | Small to medium            |
| Zeek                        | Network logs   | N/A       | Excellent                            | Via integrations | Yes    | Medium to enterprise       |
| Suricata                    | Network events | N/A       | Excellent                            | Via integrations | Yes    | Medium to enterprise       |
| OpenVAS                     | Scan results   | N/A       | Excellent (vulnerability assessment) | Good             | Yes    | Any                        |

## Recommended architectures

For a **single Linux desktop or server**:

* Netdata for live system and application health.
* Fail2ban for automated protection of exposed services.
* AIDE for file integrity monitoring.
* Uptime Kuma if you want external checks of HTTP/SSH availability.

For **one to ten Internet-facing servers**:

* Wazuh as the central security platform.
* Grafana + Prometheus + Loki for performance metrics and log aggregation.
* Fail2ban on each server.
* OpenVAS run periodically (e.g., weekly or monthly) against the servers.

For a **home lab or small business**:

* Wazuh
* Grafana
* Loki
* Prometheus
* Zeek (if you want visibility into network traffic)
* Suricata (if you want network intrusion detection)
* OpenVAS
* Fail2ban

This combination gives you host health, centralized logs, security events, network monitoring, dashboards, and alerting while remaining entirely open source. It is more complex to deploy than a single package, but it is also the most capable and is broadly representative of modern Linux monitoring practices.

