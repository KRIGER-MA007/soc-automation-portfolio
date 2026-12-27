# SOC analyst portfolio

Hands-on security projects by Mohamed. I'm looking for my first SOC analyst role.

**[View the website](https://kriger-ma007.github.io/soc-automation-portfolio/)**

## Projects

### 1. SOC automation lab

**What it is:** a home lab that turns activity on a Windows PC into an alert that is ready to investigate.

**How it works:** Sysmon records what happens on the PC. Wazuh checks it against its rules and raises an alert. Shuffle passes the alert on, VirusTotal checks the file if there is a hash, and TheHive holds the case.

```mermaid
flowchart LR
  A[Windows 11 + Sysmon] --> B[Wazuh]
  B --> C[Shuffle]
  C --> D[VirusTotal]
  D --> E[TheHive]
  E --> F[I investigate]
```

**What I did:** I tested it by making PowerShell create a program file in the Windows folder. I investigated the alert and closed it as a true positive with no impact, because it was my own test.

**What I learned:** connecting the tools was the hard part. I had to fix permission errors, duplicate alerts and a connection address that kept changing.

[See how the lab works](https://kriger-ma007.github.io/soc-automation-portfolio/soc-automation.html)

### 2. Splunk threat hunts

**What it is:** three investigations in Splunk, using TryHackMe training data.

#### The lookalike account

I searched for WMIC, a built-in Windows tool that attackers misuse. I found a command that created an account called `A1berto` on another computer. It copies the name of the administrator `Alberto`, using the number 1 instead of the letter l. **Result: suspicious, escalate.**

#### LSASS access

LSASS handles Windows logins, so attackers try to steal passwords from its memory. I found 25 events where another process opened it. None of them had permission to read its memory. **Result: no sign of password theft in these events.**

#### Command-and-control traffic

The firewall allowed 285 events to an address labelled as an attacker's server, adding up to about 126 KB. My first search gave a number that was 8 times too high, so I found the problem and corrected it. **Result: suspicious, escalate. The logs don't show what was sent.**

**What I learned:** read names one character at a time, check what an event was allowed to do, and make sure a number makes sense before trusting it.

[Read the three hunts](https://kriger-ma007.github.io/soc-automation-portfolio/threat-hunting.html) or the [written report](reports/threat-hunting-report.md)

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
