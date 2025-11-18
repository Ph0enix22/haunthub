# 🎯 Red Team vs Blue Team - 100 Comprehensive Scenarios Plan

## Overview
Creating 100 total scenarios (50 Red Team + 50 Blue Team) with elaborate descriptions and difficulty-based hints.

## 🔴 Red Team Scenarios (50 Total)

### Easy Difficulty (15 scenarios)
**Characteristics**: Very clear hints, simple 3-step actions, obvious keywords

1. **🔍 Basic Port Scan** - Discover open ports (scan → identify → report)
2. **🌐 Web Directory Scan** - Find hidden directories (enumerate → access → document)
3. **📧 Email Harvesting** - Collect emails for phishing (search → harvest → compile)
4. **🔓 Default Credentials** - Try default passwords (locate → attempt → access)
5. **📱 WiFi Reconnaissance** - Map wireless networks (discover → analyze → document)
6. **🖥️ Banner Grabbing** - Identify service versions (connect → grab → analyze)
7. **🔎 Google Dorking** - Find exposed data (search → extract → save)
8. **📄 Metadata Extraction** - Extract file metadata (download → extract → analyze)
9. **🌍 Subdomain Enumeration** - Find subdomains (enumerate → verify → list)
10. **👤 Username Enumeration** - Discover valid usernames (probe → identify → compile)
11. **🔗 Link Analysis** - Map website structure (crawl → map → analyze)
12. **📊 Technology Fingerprinting** - Identify web technologies (scan → identify → document)
13. **🗂️ Backup File Discovery** - Find backup files (search → download → examine)
14. **📞 VoIP Enumeration** - Discover VoIP extensions (scan → enumerate → test)
15. **🔐 SSL/TLS Analysis** - Check certificate security (connect → analyze → report)

### Medium Difficulty (20 scenarios)
**Characteristics**: Moderate hints, 4-5 steps, requires some knowledge

16. **💉 SQL Injection** - Exploit database vulnerability (discover → test → inject → extract → cover)
17. **🎣 Spear Phishing** - Targeted email attack (research → craft → send → monitor → exploit)
18. **🔑 Password Spraying** - Try common passwords (enumerate → spray → verify → access → persist)
19. **🌐 XSS Attack** - Cross-site scripting (find → craft → inject → steal → exfiltrate)
20. **📡 Man-in-the-Middle** - Intercept traffic (position → intercept → modify → forward → extract)
21. **🔓 Session Hijacking** - Steal user sessions (capture → analyze → replay → access → maintain)
22. **📤 File Upload Exploit** - Upload malicious files (discover → craft → upload → execute → control)
23. **🔄 CSRF Attack** - Cross-site request forgery (analyze → craft → deliver → trigger → verify)
24. **🗄️ NoSQL Injection** - Exploit NoSQL databases (identify → test → inject → extract → document)
25. **🔐 Weak Encryption** - Break weak crypto (identify → capture → crack → decrypt → access)
26. **📨 Email Spoofing** - Forge sender address (research → craft → spoof → send → monitor)
27. **🌐 Subdomain Takeover** - Claim abandoned subdomain (discover → verify → claim → exploit → maintain)
28. **🔧 API Exploitation** - Abuse API endpoints (discover → test → exploit → extract → automate)
29. **📱 Mobile App Reverse** - Decompile mobile app (extract → decompile → analyze → exploit → test)
30. **🔗 SSRF Attack** - Server-side request forgery (find → craft → exploit → pivot → extract)
31. **🗃️ Directory Traversal** - Access unauthorized files (identify → test → traverse → read → exfiltrate)
32. **🔓 Authentication Bypass** - Skip login (analyze → test → bypass → access → persist)
33. **📊 GraphQL Injection** - Exploit GraphQL API (discover → introspect → inject → extract → document)
34. **🌐 DNS Tunneling** - Exfiltrate via DNS (setup → encode → transmit → decode → verify)
35. **🔐 JWT Token Exploit** - Manipulate JSON tokens (capture → decode → modify → sign → replay)

### Hard Difficulty (15 scenarios)
**Characteristics**: Subtle hints, 5-7 steps, advanced techniques

36. **⬆️ Privilege Escalation** - Gain admin rights (enumerate → exploit → escalate → persist → cover)
37. **🔒 Ransomware Deploy** - Simulate ransomware (infiltrate → spread → encrypt → demand → cleanup)
38. **🎭 Advanced Persistent Threat** - Long-term access (infiltrate → establish → persist → exfiltrate → cover → maintain)
39. **🌐 Zero-Day Exploit** - Use unknown vulnerability (research → develop → test → exploit → report → patch)
40. **🔓 Kernel Exploit** - Compromise OS kernel (research → develop → test → exploit → escalate → persist)
41. **📡 Rogue Access Point** - Evil twin attack (setup → broadcast → capture → decrypt → exploit → maintain)
42. **🔐 Certificate Authority Compromise** - Attack PKI (research → infiltrate → extract → forge → deploy → cover)
43. **🌐 Supply Chain Attack** - Compromise vendor (research → infiltrate → inject → distribute → monitor → maintain)
44. **🔓 Firmware Backdoor** - Implant persistent backdoor (extract → analyze → modify → inject → flash → verify)
45. **📊 Side-Channel Attack** - Exploit timing/power (setup → measure → analyze → extract → verify → document)
46. **🎯 Watering Hole** - Compromise common site (research → infiltrate → inject → monitor → exploit → cleanup)
47. **🔐 Cryptographic Attack** - Break encryption (capture → analyze → attack → decrypt → verify → document)
48. **🌐 BGP Hijacking** - Redirect internet traffic (research → announce → redirect → intercept → restore → cover)
49. **🔓 Hardware Implant** - Physical device compromise (access → implant → configure → test → exfiltrate → remove)
50. **📡 Satellite Hacking** - Compromise satellite comms (research → intercept → decode → inject → control → monitor)

## 🔵 Blue Team Scenarios (50 Total)

### Easy Difficulty (15 scenarios)
**Characteristics**: Obvious indicators, clear actions needed

1. **🚨 Failed Login Alerts** - Detect brute force (Block IP → Reset password → Enable MFA)
2. **🔍 Suspicious Process** - Kill malware process (Identify → Terminate → Scan → Remove)
3. **📧 Phishing Email** - Block phishing campaign (Quarantine → Block sender → Alert users)
4. **🌐 Port Scan Detection** - Stop reconnaissance (Block IP → Enable firewall → Monitor)
5. **🔓 Weak Password Found** - Enforce policy (Reset → Notify user → Update policy)
6. **📤 Large Upload** - Stop data exfiltration (Block → Suspend account → Investigate)
7. **🔐 Expired Certificate** - Renew SSL/TLS (Generate → Install → Verify → Monitor)
8. **🗂️ Unauthorized File** - Remove backdoor (Identify → Delete → Scan → Patch)
9. **📊 Traffic Spike** - Mitigate DDoS (Enable protection → Block IPs → Scale resources)
10. **🔍 Malware Signature** - Quarantine threat (Isolate → Remove → Scan → Update)
11. **📱 Rogue Device** - Remove unauthorized device (Detect → Disconnect → Investigate → Block)
12. **🌐 DNS Anomaly** - Block malicious domain (Identify → Block → Monitor → Report)
13. **🔓 Open Share** - Secure file shares (Identify → Restrict → Audit → Monitor)
14. **📧 SPF Failure** - Fix email authentication (Configure → Test → Deploy → Monitor)
15. **🔐 Outdated Software** - Patch vulnerability (Identify → Test → Deploy → Verify)

### Medium Difficulty (20 scenarios)
**Characteristics**: Multiple indicators, complex response

16. **🚨 Ransomware Outbreak** - Contain and recover (Isolate → Block C2 → Restore → Investigate → Patch)
17. **🕵️ Data Exfiltration** - Stop data theft (Suspend account → Block destination → Preserve evidence → Investigate → Report)
18. **🌐 Web Shell Detected** - Remove backdoor (Identify → Remove → Patch → Review logs → Monitor)
19. **🔓 Compromised Credentials** - Secure accounts (Reset passwords → Revoke sessions → Enable MFA → Investigate → Monitor)
20. **📡 C2 Communication** - Block command server (Identify → Block → Isolate → Analyze → Remediate)
21. **🔐 Certificate Mismatch** - Investigate MITM (Verify → Block → Investigate → Replace → Monitor)
22. **🌐 SQL Injection Attempt** - Protect database (Block → Patch → Review → Implement WAF → Monitor)
23. **📊 Abnormal Traffic** - Investigate anomaly (Analyze → Identify → Block → Investigate → Document)
24. **🔍 Privilege Escalation** - Contain breach (Revoke → Audit → Patch → Monitor → Report)
25. **📧 Business Email Compromise** - Stop fraud (Verify → Block → Recover → Educate → Implement controls)
26. **🌐 API Abuse** - Rate limit attacks (Identify → Throttle → Block → Patch → Monitor)
27. **🔓 Session Anomaly** - Terminate hijacked session (Identify → Terminate → Reset → Investigate → Enhance)
28. **📤 Insider Threat** - Investigate suspicious user (Monitor → Collect evidence → Restrict → Investigate → Report)
29. **🔐 Weak Cipher** - Upgrade encryption (Identify → Configure → Test → Deploy → Verify)
30. **🌐 XSS Attack** - Sanitize inputs (Identify → Patch → Implement CSP → Test → Monitor)
31. **📊 Log Tampering** - Secure audit trail (Detect → Preserve → Investigate → Enhance → Monitor)
32. **🔍 Lateral Movement** - Stop spread (Segment → Block → Investigate → Remediate → Monitor)
33. **📧 Spam Campaign** - Block mass emails (Identify → Block → Update filters → Investigate → Report)
34. **🌐 DNS Tunneling** - Block covert channel (Detect → Block → Investigate → Implement DPI → Monitor)
35. **🔓 Token Theft** - Revoke compromised tokens (Identify → Revoke → Reset → Investigate → Enhance)

### Hard Difficulty (15 scenarios)
**Characteristics**: Subtle indicators, complex investigation

36. **🎭 APT Detection** - Find advanced threat (Analyze → Hunt → Contain → Eradicate → Recover → Report)
37. **🔐 Zero-Day Response** - Mitigate unknown exploit (Detect → Analyze → Contain → Develop patch → Deploy → Monitor)
38. **🌐 Supply Chain Compromise** - Secure vendor access (Identify → Isolate → Investigate → Remediate → Verify → Monitor)
39. **🔓 Firmware Backdoor** - Remove persistent threat (Detect → Extract → Analyze → Remove → Verify → Monitor)
40. **📊 Steganography** - Detect hidden data (Analyze → Extract → Decode → Block → Investigate → Document)
41. **🔐 Cryptojacking** - Stop resource theft (Detect → Terminate → Block → Investigate → Patch → Monitor)
42. **🌐 Watering Hole Defense** - Protect users (Detect → Block → Patch → Educate → Monitor → Report)
43. **🔍 Memory Forensics** - Analyze RAM dump (Capture → Analyze → Extract → Investigate → Document → Remediate)
44. **📡 Rogue Access Point** - Eliminate evil twin (Detect → Locate → Disable → Investigate → Secure → Monitor)
45. **🔓 Rootkit Detection** - Find hidden malware (Scan → Detect → Analyze → Remove → Verify → Rebuild)
46. **🌐 BGP Hijack Response** - Restore routing (Detect → Verify → Contact ISP → Restore → Monitor → Document)
47. **🔐 Side-Channel Defense** - Mitigate timing attacks (Detect → Analyze → Implement countermeasures → Test → Monitor)
48. **📊 Polymorphic Malware** - Stop evolving threat (Detect → Analyze → Develop signature → Deploy → Monitor → Update)
49. **🔍 Fileless Malware** - Detect memory-only threat (Monitor → Detect → Analyze → Terminate → Investigate → Harden)
50. **🌐 Nation-State Attack** - Defend against APT (Detect → Analyze → Contain → Eradicate → Recover → Report → Enhance)

## 📋 Implementation Structure

### Red Team Scenario Format
```javascript
{
  id: unique UUID,
  name: '🔍 Scenario Name',
  description: 'Brief description',
  vividDescription: 'Elaborate story-like description with real-world analogy',
  difficulty: 'easy' | 'medium' | 'hard',
  steps: [
    {
      action: 'keyword',
      target: 'what to target',
      tool: 'tool name',
      description: 'What this step does',
      hint: 'Difficulty-appropriate hint',
      example: 'exact input example'
    }
  ],
  points: { red: number, blue: number },
  learningPoints: ['Educational takeaway 1', 'Educational takeaway 2']
}
```

### Blue Team Scenario Format
```javascript
{
  id: unique UUID,
  type: 'incident_response' | 'log_analysis' | 'threat_hunting',
  name: '🚨 Incident Name',
  description: 'Brief description',
  vividDescription: 'Urgent, story-like incident description',
  difficulty: 'easy' | 'medium' | 'hard',
  indicators: ['Indicator 1', 'Indicator 2', ...],
  logs: ['Log entry 1', 'Log entry 2', ...],
  threat: 'Type of threat',
  correctActions: ['Action 1', 'Action 2', 'Action 3'],
  hints: ['Hint 1', 'Hint 2', 'Hint 3'],
  learningPoints: ['Learning 1', 'Learning 2']
}
```

## 🎯 Hint Guidelines by Difficulty

### Easy
- **Very explicit**: "Type 'scan' to start"
- **Direct keywords**: Tells exactly what to type
- **Step-by-step**: Breaks down each action
- **Examples provided**: Shows exact input

### Medium  
- **Moderate guidance**: "You need to inject SQL code"
- **Conceptual hints**: Explains what to do, not exact words
- **Technical terms**: Uses proper security terminology
- **Context clues**: Provides situation-based hints

### Hard
- **Subtle hints**: "Consider persistence mechanisms"
- **Strategic guidance**: High-level approach only
- **Minimal examples**: User must figure out specifics
- **Advanced concepts**: Assumes security knowledge

## ✅ Next Steps

Would you like me to:
1. **Implement all 100 scenarios** in the generator file?
2. **Start with a subset** (e.g., 20 Red + 20 Blue)?
3. **Focus on specific difficulty** levels first?
4. **Create a different structure** for the scenarios?

Let me know your preference and I'll proceed with the full implementation!
