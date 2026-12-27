# Threat hunting report

Three hunts in Splunk, completed in September 2026. The data comes from two TryHackMe training datasets, so these are three separate hunts and not one attack.

| Hunt | Result | Action |
|---|---|---|
| Lookalike account | Account changes confirmed. Approval unknown | Escalate |
| LSASS access | No sign of password theft in these events | Close, with follow-up checks |
| Command-and-control traffic | Suspicious traffic allowed. Contents unknown | Escalate |

## 1. The lookalike account

**When:** 15 April 2022, 08:06:01 to 08:06:02 (Splunk display time)
**Who:** `Cybertees\James`
**Where:** `WORKSTATION6`

PowerShell started WMIC, a built-in Windows tool. The command told `WORKSTATION6` to create a user called `A1berto`.

```spl
index=windowslogs earliest=0 latest=now
EventID=1 Image="*WMIC.exe"
| sort 0 _time
| table _time Hostname User Image CommandLine ParentImage ParentCommandLine ProcessGuid
```

The name uses the number 1 instead of the letter l. A separate account, `Cybertees\Alberto`, has an ID ending in `-500`, which is the built-in administrator. The new account copies that name.

I then searched for the new account's ID.

```spl
index=windowslogs earliest=0 latest=now
"S-1-5-21-1969843730-2406867588-1543852148-1000"
| sort 0 RecordNumber
| table _time RecordNumber EventID Hostname SubjectUserName TargetDomainName TargetUserName MemberSid
```

| Record | Event | Meaning |
|---|---|---|
| 56078 | 4728 | Added to the default group, "None" |
| 56079 | 4720 | Account created |
| 56080 | 4724 | Password reset attempted |
| 56081 | 4729 | Removed from the default group |
| 56082 | 4726 | Account deleted |

**Not confirmed:** whether James typed the command, whether it was approved, and whether anyone logged in with the account.

**Next steps:** escalate, check approval with James and his manager, search for logons using the new ID, and find out what started PowerShell.

## 2. LSASS access

**When:** 15 April 2022, 08:06:02 to 08:06:43 (Splunk display time)

LSASS handles Windows logins, so attackers try to read passwords from its memory.

```spl
index=windowslogs earliest=0 latest=now
EventID=10 TargetImage="*lsass.exe"
| sort 0 _time
| table _time Hostname SourceImage TargetImage GrantedAccess SourceProcessGUID TargetProcessGUID
```

All 25 events came from `C:\windows\system32\svchost.exe`. The access values were `0x1000` (24 events) and `0x2000` (1 event). Neither can read memory, which needs `0x0010`. See [Microsoft's list of process access rights](https://learn.microsoft.com/en-us/windows/win32/procthread/process-security-and-access-rights).

**Not confirmed:** what started these `svchost.exe` processes. My search for their start events returned nothing.

**Next steps:** search for access values that can read memory, such as `0x1010` and `0x1410`, and check the file signatures.

## 3. Command-and-control traffic

The firewall labelled `198.51.100.55` as `C2_CONTACT`.

```spl
index=main sourcetype=firewall_logs earliest=0 latest=now dest_ip="198.51.100.55" action=ALLOWED
| stats count AS events sum(bytes_transferred) AS total_bytes
```

The firewall allowed 285 events, adding up to 126,167 bytes. An earlier search showed the source as `10.10.1.5` and the port as 8080.

**A mistake I caught:** my first search reported 2,280 events and 2,018,672 bytes, but the dataset only has 1,572 events. The counts were exactly 8 and 16 times too high. The likely cause is that `spath` read fields Splunk had already read, so each value was counted twice.

**Not confirmed:** what was sent, how much of it was going out, and whether the address is really malicious. The label came from the lab.

**Next steps:** escalate, recommend isolating `10.10.1.5`, find the program that made the connections, and check proxy or packet records.

## MITRE ATT&CK

| Technique | Name | Status |
|---|---|---|
| T1059.001 | PowerShell | Seen |
| T1047 | Windows Management Instrumentation | Seen |
| T1136.001 | Create Account: Local Account | Seen |
| T1036.010 | Masquerading: Masquerade Account Name | Likely |
| T1003.001 | OS Credential Dumping: LSASS Memory | Not seen |
| T1041 | Exfiltration Over C2 Channel | Possible |

## Evidence

All screenshots are in [`assets/threat-hunts`](../assets/threat-hunts). I covered the password in the WMIC command.
