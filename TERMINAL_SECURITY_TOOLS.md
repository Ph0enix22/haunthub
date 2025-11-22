# 🔐 Terminal Simulator - Security Tools Enhanced!

## Overview

The Terminal Simulator now includes **11 professional security/penetration testing tools** with realistic output simulations!

## ✅ Added Security Tools

### 1. **Nmap** - Network Scanner
```bash
nmap 192.168.1.1
nmap target.com
```
- Port scanning simulation
- Service detection
- Shows open ports (22, 80, 443, 3306, 8080)
- **Points**: 5

### 2. **Metasploit Framework**
```bash
metasploit
msfconsole
```
- Full exploitation framework simulation
- Shows exploit modules, payloads, encoders
- Meterpreter session simulation
- System information gathering
- **Points**: 10

### 3. **SQLMap** - SQL Injection Tool
```bash
sqlmap http://target.com/page?id=1
```
- Automated SQL injection testing
- Database enumeration
- Shows vulnerable parameters
- Lists available databases
- **Points**: 10

### 4. **Burp Suite** - Web Vulnerability Scanner
```bash
burpsuite
```
- HTTP/HTTPS proxy simulation
- Web application scanning
- Vulnerability detection (SQL injection, XSS)
- Endpoint discovery
- **Points**: 8

### 5. **Wireshark** - Packet Analyzer
```bash
wireshark
```
- Network traffic capture
- Packet inspection
- Protocol analysis
- Shows Ethernet, IP, TCP, HTTP layers
- **Points**: 7

### 6. **Hydra** - Password Cracker
```bash
hydra ssh://192.168.1.50
hydra ftp://target.com
```
- Brute force attack simulation
- Multiple protocol support
- Shows cracked credentials
- Success rate statistics
- **Points**: 8

### 7. **John the Ripper** - Password Hash Cracker
```bash
john
```
- Password hash cracking
- Multiple hash format support
- Dictionary attack simulation
- Shows cracked passwords
- **Points**: 8

### 8. **Nikto** - Web Server Scanner
```bash
nikto http://target.com
```
- Web server vulnerability scanning
- Outdated software detection
- Security header analysis
- Directory discovery
- **Points**: 7

### 9. **Aircrack-ng** - WiFi Security Tool
```bash
aircrack-ng
```
- WPA/WPA2 cracking simulation
- Wireless network analysis
- Key recovery
- IV collection
- **Points**: 9

### 10. **Gobuster** - Directory Brute-Forcer
```bash
gobuster http://target.com
```
- Directory and file discovery
- Wordlist-based enumeration
- Status code filtering
- Hidden endpoint discovery
- **Points**: 6

### 11. **Hashcat** - Advanced Password Recovery
```bash
hashcat
```
- GPU-accelerated password cracking
- Multiple hash algorithm support
- High-speed cracking simulation
- MD5, SHA1, bcrypt support
- **Points**: 9

## Total Commands Now Available

### Basic Commands: 30+
- File system, text processing, system info, network utilities

### Security Tools: 11
- Professional penetration testing tools

**Total: 40+ commands!**

## Points System

Security tools award higher points due to complexity:
- Basic commands: 1-3 points
- Help/Tutorial: 5 points
- Security tools: 5-10 points

## Example Usage Session

```bash
ghost@haunthub:~$ help
# Shows all 40+ commands including security tools

ghost@haunthub:~$ nmap 192.168.1.1
Starting Nmap 7.94...
PORT     STATE SERVICE
22/tcp   open  ssh
80/tcp   open  http
443/tcp  open  https
# +5 points

ghost@haunthub:~$ sqlmap http://target.com/page?id=1
[INFO] testing for SQL injection...
[INFO] GET parameter 'id' is injectable
available databases [3]:
[*] information_schema
[*] mysql
[*] webapp_db
# +10 points

ghost@haunthub:~$ metasploit
=[ metasploit v6.3.40-dev ]
msf6 > use exploit/multi/handler
[*] Meterpreter session 1 opened
# +10 points

ghost@haunthub:~$ burpsuite
[+] Proxy listening on 127.0.0.1:8080
Vulnerabilities found:
  [HIGH] SQL Injection in /api/users?id=
  [MEDIUM] XSS in /search?q=
# +8 points

ghost@haunthub:~$ hydra ssh://192.168.1.50
[22][ssh] host: 192.168.1.50   login: admin   password: password123
[SUMMARY] 2 valid passwords found
# +8 points
```

## Educational Value

### Learning Objectives
- Understand penetration testing workflow
- Learn security tool capabilities
- Practice command syntax
- Recognize tool outputs
- Build security mindset

### Real-World Tools
All simulated tools are based on actual industry-standard security tools:
- **Nmap**: Network discovery and security auditing
- **Metasploit**: Penetration testing framework
- **SQLMap**: Automated SQL injection
- **Burp Suite**: Web application security testing
- **Wireshark**: Network protocol analyzer
- **Hydra**: Network logon cracker
- **John**: Password cracker
- **Nikto**: Web server scanner
- **Aircrack-ng**: WiFi security auditing
- **Gobuster**: Directory/file brute-forcing
- **Hashcat**: Advanced password recovery

## Safety Features

### ⚠️ Important Notes
1. **All tools are simulated** - No actual attacks are performed
2. **Safe learning environment** - Cannot harm real systems
3. **Educational purpose** - Teaches tool usage and output interpretation
4. **Ethical hacking** - Promotes responsible security practices

### Disclaimers in Output
Every security tool output includes:
```
(This is a simulation - no actual [attack type] performed)
(This is a simulation for training purposes)
```

## Use Cases

### 1. Penetration Testing Training
Learn the workflow of a security assessment:
```bash
nmap target.com          # Reconnaissance
nikto http://target.com  # Vulnerability scanning
sqlmap http://...        # Exploitation
metasploit               # Post-exploitation
```

### 2. Security Tool Familiarization
Practice with tools before using them in real environments:
```bash
burpsuite    # Learn Burp Suite interface
wireshark    # Understand packet analysis
hydra        # Practice password attacks
```

### 3. Capture The Flag (CTF) Preparation
Simulate CTF scenarios:
```bash
gobuster http://ctf.com  # Find hidden directories
cat /secrets/flag.txt    # Capture the flag
```

## Integration with Other Rooms

The Terminal Simulator complements other HauntHub rooms:
- **Phishing Room**: Use `cat` to read suspicious emails
- **Network Room**: Use `wireshark` and `nmap` for analysis
- **Password Room**: Use `john` and `hashcat` for cracking
- **Malware Room**: Use `ps` and `top` to detect processes
- **Crypto Room**: Practice with encoded files
- **Red Team Room**: Use all penetration testing tools
- **Social Engineering**: Analyze attack vectors

## Future Enhancements (Optional)

Potential additions:
- **Scenario mode**: Guided penetration testing scenarios
- **Challenge mode**: Complete objectives using specific tools
- **Tool chaining**: Combine multiple tools for complex attacks
- **Custom targets**: User-defined vulnerable systems
- **Achievement system**: Unlock tools by completing challenges
- **Tool documentation**: Built-in man pages for each tool
- **Interactive tutorials**: Step-by-step tool usage guides

## Status

✅ **11 Security Tools Implemented**
✅ **Realistic Output Simulations**
✅ **Points System Integrated**
✅ **Help Command Updated**
✅ **No Errors**
✅ **Safe & Educational**

## Testing

Test all security tools:
```bash
# Network tools
nmap 192.168.1.1
wireshark

# Web tools
burpsuite
sqlmap http://test.com
nikto http://test.com
gobuster http://test.com

# Password tools
hydra ssh://target
john
hashcat

# Exploitation
metasploit

# Wireless
aircrack-ng
```

## 🎃 Ready for Security Training!

The Terminal Simulator now provides comprehensive penetration testing tool simulations for hands-on cybersecurity education!

**Total Commands**: 40+
**Security Tools**: 11
**Max Points per Tool**: 10
**Safety**: 100% simulated
**Educational Value**: ⭐⭐⭐⭐⭐
