# SOC analyst portfolio

Hands-on security projects by Mohamed. I'm looking for my first SOC analyst role.

**[View the website](https://kriger-ma007.github.io/soc-automation-portfolio/)**

## Projects

### [Splunk threat hunts](https://kriger-ma007.github.io/soc-automation-portfolio/threat-hunting.html)

Three investigations using Splunk, Sysmon, Windows Security logs and firewall logs.

| Question | Answer |
|---|---|
| Who created this account? | James's account created `A1berto`, a lookalike of the administrator `Alberto` |
| Did something steal passwords from LSASS? | These 25 events could not have. None had permission to read memory |
| Did data leave the network? | Suspicious traffic was allowed out 285 times. The logs don't show what was in it |

[Read the written report](reports/threat-hunting-report.md)

### [SOC automation lab](https://kriger-ma007.github.io/soc-automation-portfolio/soc-automation.html)

A home lab that sends Windows alerts to a case management tool, ready to investigate.

```mermaid
flowchart LR
  A[Windows 11 + Sysmon] --> B[Wazuh]
  B --> C[Shuffle]
  C --> D[VirusTotal]
  D --> E[TheHive]
  E --> F[I investigate]
```

## Skills shown here

- Searching logs in Splunk
- Reading Windows Security and Sysmon events
- Matching activity to MITRE ATT&CK
- Connecting security tools with webhooks and APIs
- Investigating, documenting and closing a case

## What's in this repo

| Path | Contents |
|---|---|
| `index.html`, `soc-automation.html`, `threat-hunting.html` | The website |
| `reports/` | The written threat hunting report |
| `assets/` | Screenshots and fonts |

## About this work

All of it was done in training labs: my own virtual machines and TryHackMe datasets. I built the lab and ran the investigations. I used AI to help design the website and edit the wording.

The site uses the [Atkinson Hyperlegible](https://www.brailleinstitute.org/freefont/) fonts, which are designed to make similar characters like `1` and `l` easy to tell apart.
