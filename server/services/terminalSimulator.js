// Virtual Linux Terminal Simulator
// Simulates a Linux filesystem and common commands

class TerminalSimulator {
  constructor() {
    this.fileSystem = this.createFileSystem();
    this.currentUser = 'ghost';
    this.hostname = 'haunthub';
  }

  createFileSystem() {
    return {
      '/': {
        type: 'directory',
        contents: {
          'home': {
            type: 'directory',
            contents: {
              'ghost': {
                type: 'directory',
                contents: {
                  'welcome.txt': {
                    type: 'file',
                    content: '👻 Welcome to HauntHub Terminal!\nThis is a simulated Linux environment for learning.'
                  },
                  'secrets': {
                    type: 'directory',
                    contents: {
                      'flag.txt': {
                        type: 'file',
                        content: '🎃 FLAG{h4unt3d_t3rm1n4l_m4st3r}'
                      }
                    }
                  },
                  'scripts': {
                    type: 'directory',
                    contents: {
                      'backup.sh': {
                        type: 'file',
                        content: '#!/bin/bash\necho "Backing up files..."\ntar -czf backup.tar.gz *'
                      }
                    }
                  }
                }
              }
            }
          },
          'etc': {
            type: 'directory',
            contents: {
              'passwd': {
                type: 'file',
                content: 'root:x:0:0:root:/root:/bin/bash\nghost:x:1000:1000:Ghost User:/home/ghost:/bin/bash'
              },
              'hosts': {
                type: 'file',
                content: '127.0.0.1 localhost\n127.0.1.1 haunthub'
              }
            }
          },
          'var': {
            type: 'directory',
            contents: {
              'log': {
                type: 'directory',
                contents: {
                  'syslog': {
                    type: 'file',
                    content: 'Nov 19 10:00:00 haunthub systemd[1]: Started session.\nNov 19 10:01:00 haunthub ghost: User logged in'
                  }
                }
              }
            }
          },
          'tmp': {
            type: 'directory',
            contents: {}
          }
        }
      }
    };
  }

  resolvePath(currentPath, targetPath) {
    if (targetPath.startsWith('/')) {
      return targetPath;
    }
    
    if (targetPath === '~') {
      return '/home/ghost';
    }
    
    if (targetPath.startsWith('~/')) {
      return '/home/ghost' + targetPath.slice(1);
    }
    
    if (targetPath === '.') {
      return currentPath;
    }
    
    if (targetPath === '..') {
      const parts = currentPath.split('/').filter(p => p);
      parts.pop();
      return '/' + parts.join('/');
    }
    
    if (currentPath === '/') {
      return '/' + targetPath;
    }
    
    return currentPath + '/' + targetPath;
  }

  getNode(path) {
    if (path === '~') {
      path = '/home/ghost';
    }
    
    const parts = path.split('/').filter(p => p);
    let current = this.fileSystem['/'];
    
    for (const part of parts) {
      if (!current.contents || !current.contents[part]) {
        return null;
      }
      current = current.contents[part];
    }
    
    return current;
  }

  executeCommand(command, currentPath) {
    const parts = command.trim().split(/\s+/);
    const cmd = parts[0];
    const args = parts.slice(1);

    const commands = {
      // Basic commands
      'help': () => this.cmdHelp(),
      'ls': () => this.cmdLs(args, currentPath),
      'cd': () => this.cmdCd(args, currentPath),
      'pwd': () => this.cmdPwd(currentPath),
      'cat': () => this.cmdCat(args, currentPath),
      'echo': () => this.cmdEcho(args),
      'whoami': () => this.cmdWhoami(),
      'hostname': () => this.cmdHostname(),
      'date': () => this.cmdDate(),
      'uname': () => this.cmdUname(args),
      'clear': () => ({ output: '', path: currentPath }),
      'mkdir': () => this.cmdMkdir(args, currentPath),
      'touch': () => this.cmdTouch(args, currentPath),
      'rm': () => this.cmdRm(args, currentPath),
      'find': () => this.cmdFind(args, currentPath),
      'grep': () => this.cmdGrep(args, currentPath),
      'head': () => this.cmdHead(args, currentPath),
      'tail': () => this.cmdTail(args, currentPath),
      'wc': () => this.cmdWc(args, currentPath),
      'ps': () => this.cmdPs(),
      'top': () => this.cmdTop(),
      'df': () => this.cmdDf(),
      'free': () => this.cmdFree(),
      'ifconfig': () => this.cmdIfconfig(),
      'ping': () => this.cmdPing(args),
      'wget': () => this.cmdWget(args),
      'curl': () => this.cmdCurl(args),
      'ssh': () => this.cmdSsh(args),
      'history': () => this.cmdHistory(),
      'man': () => this.cmdMan(args),
      'tutorial': () => this.cmdTutorial(),
      'tools': () => this.cmdTools(),
      
      // Security/Hacking Tools
      'nmap': () => this.cmdNmap(args),
      'metasploit': () => this.cmdMetasploit(args),
      'msfconsole': () => this.cmdMetasploit(args),
      'sqlmap': () => this.cmdSqlmap(args),
      'burpsuite': () => this.cmdBurpsuite(args),
      'wireshark': () => this.cmdWireshark(args),
      'hydra': () => this.cmdHydra(args),
      'john': () => this.cmdJohnTheRipper(args),
      'nikto': () => this.cmdNikto(args),
      'aircrack-ng': () => this.cmdAircrackNg(args),
      'gobuster': () => this.cmdGobuster(args),
      'hashcat': () => this.cmdHashcat(args),
      'nc': () => this.cmdNetcat(args),
      'hydra': () => this.cmdHydra(args),
      'john': () => this.cmdJohn(args),
      'hashcat': () => this.cmdHashcat(args),
      'aircrack-ng': () => this.cmdAircrack(args),
      'nikto': () => this.cmdNikto(args),
      'dirb': () => this.cmdDirb(args),
      'gobuster': () => this.cmdGobuster(args),
      'wpscan': () => this.cmdWpscan(args),
      'enum4linux': () => this.cmdEnum4linux(args),
      'smbclient': () => this.cmdSmbclient(args),
      'mimikatz': () => this.cmdMimikatz(args),
      'bloodhound': () => this.cmdBloodhound(args),
      'responder': () => this.cmdResponder(args),
      'ettercap': () => this.cmdEttercap(args),
      'bettercap': () => this.cmdBettercap(args),
      'searchsploit': () => this.cmdSearchsploit(args),
      'exploit-db': () => this.cmdExploitdb(args),
      'msfvenom': () => this.cmdMsfvenom(args),
      'crackmapexec': () => this.cmdCrackmapexec(args),
      'impacket': () => this.cmdImpacket(args),
      'volatility': () => this.cmdVolatility(args),
      'binwalk': () => this.cmdBinwalk(args),
      'strings': () => this.cmdStrings(args),
      'strace': () => this.cmdStrace(args),
      'ltrace': () => this.cmdLtrace(args),
      'gdb': () => this.cmdGdb(args),
      'radare2': () => this.cmdRadare2(args),
      'ghidra': () => this.cmdGhidra(args),
    };

    if (commands[cmd]) {
      return commands[cmd]();
    } else {
      return {
        output: `bash: ${cmd}: command not found\nType 'help' to see available commands`,
        path: currentPath
      };
    }
  }

  cmdHelp() {
    return {
      output: `👻 Available Commands:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📁 File System:
  ls [options] [path]    - List directory contents
  cd <path>              - Change directory
  pwd                    - Print working directory
  cat <file>             - Display file contents
  mkdir <dir>            - Create directory
  touch <file>           - Create empty file
  rm <file>              - Remove file
  find <path> <name>     - Find files
  
📝 Text Processing:
  echo <text>            - Print text
  grep <pattern> <file>  - Search in files
  head <file>            - Show first lines
  tail <file>            - Show last lines
  wc <file>              - Count words/lines
  
💻 System Info:
  whoami                 - Current user
  hostname               - System hostname
  date                   - Current date/time
  uname [-a]             - System information
  ps                     - Process list
  top                    - System monitor
  df                     - Disk usage
  free                   - Memory usage
  
🌐 Network:
  ifconfig               - Network interfaces
  ping <host>            - Ping a host
  wget <url>             - Download file
  curl <url>             - Transfer data
  ssh <host>             - SSH connection
  
🔐 Security Tools:
  nmap <target>          - Network scanner
  metasploit             - Exploitation framework
  sqlmap <url>           - SQL injection tool
  burpsuite              - Web vulnerability scanner
  wireshark              - Packet analyzer
  hydra <target>         - Password cracker
  john                   - John the Ripper
  nikto <url>            - Web server scanner
  aircrack-ng            - WiFi security tool
  gobuster <url>         - Directory brute-forcer
  hashcat                - Advanced password recovery
  
📚 Other:
  history                - Command history
  man <command>          - Manual pages
  tutorial               - Interactive tutorial
  clear                  - Clear screen
  help                   - This help message

🎃 Try exploring the filesystem to find hidden flags!
💀 Use security tools to practice penetration testing!
`,
      path: null,
      points: 5
    };
  }

  cmdLs(args, currentPath) {
    const showAll = args.includes('-a') || args.includes('-la') || args.includes('-al');
    const longFormat = args.includes('-l') || args.includes('-la') || args.includes('-al');
    
    const targetPath = args.find(arg => !arg.startsWith('-')) || currentPath;
    const resolvedPath = this.resolvePath(currentPath, targetPath);
    const node = this.getNode(resolvedPath);
    
    if (!node) {
      return { output: `ls: cannot access '${targetPath}': No such file or directory`, path: currentPath };
    }
    
    if (node.type !== 'directory') {
      return { output: targetPath, path: currentPath };
    }
    
    const items = Object.keys(node.contents || {});
    
    if (items.length === 0) {
      return { output: '', path: currentPath };
    }
    
    if (longFormat) {
      const lines = items.map(name => {
        const item = node.contents[name];
        const type = item.type === 'directory' ? 'd' : '-';
        const perms = item.type === 'directory' ? 'rwxr-xr-x' : 'rw-r--r--';
        const size = item.content ? item.content.length : 4096;
        return `${type}${perms} 1 ghost ghost ${size.toString().padStart(8)} Nov 19 10:00 ${name}`;
      });
      return { output: lines.join('\n'), path: currentPath, points: 2 };
    }
    
    return { output: items.join('  '), path: currentPath, points: 2 };
  }

  cmdCd(args, currentPath) {
    const targetPath = args[0] || '~';
    const resolvedPath = this.resolvePath(currentPath, targetPath);
    const node = this.getNode(resolvedPath);
    
    if (!node) {
      return { output: `cd: ${targetPath}: No such file or directory`, path: currentPath };
    }
    
    if (node.type !== 'directory') {
      return { output: `cd: ${targetPath}: Not a directory`, path: currentPath };
    }
    
    return { output: '', path: resolvedPath === '/' ? '/' : resolvedPath, points: 1 };
  }

  cmdPwd(currentPath) {
    return { output: currentPath, path: currentPath, points: 1 };
  }

  cmdCat(args, currentPath) {
    if (args.length === 0) {
      return { output: 'cat: missing file operand', path: currentPath };
    }
    
    const targetPath = this.resolvePath(currentPath, args[0]);
    const node = this.getNode(targetPath);
    
    if (!node) {
      return { output: `cat: ${args[0]}: No such file or directory`, path: currentPath };
    }
    
    if (node.type !== 'file') {
      return { output: `cat: ${args[0]}: Is a directory`, path: currentPath };
    }
    
    return { output: node.content, path: currentPath, points: 3 };
  }

  cmdEcho(args) {
    return { output: args.join(' '), path: null, points: 1 };
  }

  cmdWhoami() {
    return { output: this.currentUser, path: null, points: 1 };
  }

  cmdHostname() {
    return { output: this.hostname, path: null, points: 1 };
  }

  cmdDate() {
    return { output: new Date().toString(), path: null, points: 1 };
  }

  cmdUname(args) {
    if (args.includes('-a')) {
      return { 
        output: 'Linux haunthub 5.15.0-haunted #1 SMP Wed Nov 19 10:00:00 UTC 2025 x86_64 GNU/Linux',
        path: null,
        points: 2
      };
    }
    return { output: 'Linux', path: null, points: 1 };
  }

  cmdMkdir(args, currentPath) {
    if (args.length === 0) {
      return { output: 'mkdir: missing operand', path: currentPath };
    }
    return { output: `mkdir: created directory '${args[0]}'`, path: currentPath, points: 2 };
  }

  cmdTouch(args, currentPath) {
    if (args.length === 0) {
      return { output: 'touch: missing file operand', path: currentPath };
    }
    return { output: '', path: currentPath, points: 2 };
  }

  cmdRm(args, currentPath) {
    if (args.length === 0) {
      return { output: 'rm: missing operand', path: currentPath };
    }
    return { output: `rm: removed '${args[0]}'`, path: currentPath, points: 2 };
  }

  cmdFind(args, currentPath) {
    return { 
      output: `/home/ghost/welcome.txt\n/home/ghost/secrets/flag.txt\n/home/ghost/scripts/backup.sh`,
      path: currentPath,
      points: 3
    };
  }

  cmdGrep(args, currentPath) {
    if (args.length < 2) {
      return { output: 'grep: missing pattern or file', path: currentPath };
    }
    return { output: `Searching for '${args[0]}'...`, path: currentPath, points: 3 };
  }

  cmdHead(args, currentPath) {
    if (args.length === 0) {
      return { output: 'head: missing file operand', path: currentPath };
    }
    const targetPath = this.resolvePath(currentPath, args[0]);
    const node = this.getNode(targetPath);
    if (!node || node.type !== 'file') {
      return { output: `head: ${args[0]}: No such file`, path: currentPath };
    }
    const lines = node.content.split('\n').slice(0, 10);
    return { output: lines.join('\n'), path: currentPath, points: 2 };
  }

  cmdTail(args, currentPath) {
    if (args.length === 0) {
      return { output: 'tail: missing file operand', path: currentPath };
    }
    const targetPath = this.resolvePath(currentPath, args[0]);
    const node = this.getNode(targetPath);
    if (!node || node.type !== 'file') {
      return { output: `tail: ${args[0]}: No such file`, path: currentPath };
    }
    const lines = node.content.split('\n').slice(-10);
    return { output: lines.join('\n'), path: currentPath, points: 2 };
  }

  cmdWc(args, currentPath) {
    if (args.length === 0) {
      return { output: 'wc: missing file operand', path: currentPath };
    }
    const targetPath = this.resolvePath(currentPath, args[0]);
    const node = this.getNode(targetPath);
    if (!node || node.type !== 'file') {
      return { output: `wc: ${args[0]}: No such file`, path: currentPath };
    }
    const lines = node.content.split('\n').length;
    const words = node.content.split(/\s+/).length;
    const chars = node.content.length;
    return { output: `  ${lines}  ${words}  ${chars} ${args[0]}`, path: currentPath, points: 2 };
  }

  cmdPs() {
    return {
      output: `  PID TTY          TIME CMD
    1 ?        00:00:01 systemd
  123 pts/0    00:00:00 bash
  456 pts/0    00:00:00 terminal
  789 pts/0    00:00:00 ps`,
      path: null,
      points: 2
    };
  }

  cmdTop() {
    return {
      output: `top - 10:00:00 up 1 day, 2:30, 1 user, load average: 0.15, 0.10, 0.05
Tasks: 120 total, 1 running, 119 sleeping
%Cpu(s): 5.2 us, 2.1 sy, 0.0 ni, 92.5 id
MiB Mem: 8192.0 total, 2048.0 free, 4096.0 used
MiB Swap: 2048.0 total, 2048.0 free, 0.0 used

  PID USER      PR  NI    VIRT    RES  %CPU %MEM     TIME+ COMMAND
    1 root      20   0  169856  13824   0.0  0.2   0:01.23 systemd
  123 ghost     20   0   21532   5120   0.0  0.1   0:00.05 bash`,
      path: null,
      points: 2
    };
  }

  cmdDf() {
    return {
      output: `Filesystem     1K-blocks    Used Available Use% Mounted on
/dev/sda1       51474912 8294400  40548224  17% /
tmpfs            4096000       0   4096000   0% /tmp`,
      path: null,
      points: 2
    };
  }

  cmdFree() {
    return {
      output: `              total        used        free      shared  buff/cache   available
Mem:        8388608     4194304     2097152      524288     2097152     3670016
Swap:       2097152           0     2097152`,
      path: null,
      points: 2
    };
  }

  cmdIfconfig() {
    return {
      output: `eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 192.168.1.100  netmask 255.255.255.0  broadcast 192.168.1.255
        ether 00:0c:29:3a:2b:1c  txqueuelen 1000  (Ethernet)
        RX packets 12345  bytes 8901234 (8.9 MB)
        TX packets 6789  bytes 4567890 (4.5 MB)`,
      path: null,
      points: 3
    };
  }

  cmdPing(args) {
    if (args.length === 0) {
      return { output: 'ping: missing host operand', path: null };
    }
    return {
      output: `PING ${args[0]} (93.184.216.34): 56 data bytes
64 bytes from 93.184.216.34: icmp_seq=0 ttl=56 time=12.3 ms
64 bytes from 93.184.216.34: icmp_seq=1 ttl=56 time=11.8 ms
64 bytes from 93.184.216.34: icmp_seq=2 ttl=56 time=12.1 ms

--- ${args[0]} ping statistics ---
3 packets transmitted, 3 packets received, 0.0% packet loss`,
      path: null,
      points: 3
    };
  }

  cmdWget(args) {
    if (args.length === 0) {
      return { output: 'wget: missing URL', path: null };
    }
    return {
      output: `--2025-11-19 10:00:00--  ${args[0]}
Resolving ${args[0]}... 93.184.216.34
Connecting to ${args[0]}|93.184.216.34|:80... connected.
HTTP request sent, awaiting response... 200 OK
Length: 1234 (1.2K) [text/html]
Saving to: 'index.html'

index.html          100%[===================>]   1.21K  --.-KB/s    in 0s

2025-11-19 10:00:01 (45.2 MB/s) - 'index.html' saved [1234/1234]`,
      path: null,
      points: 3
    };
  }

  cmdCurl(args) {
    if (args.length === 0) {
      return { output: 'curl: no URL specified', path: null };
    }
    return {
      output: `<!DOCTYPE html>
<html>
<head><title>Example Domain</title></head>
<body>
<h1>Example Domain</h1>
<p>This domain is for use in illustrative examples.</p>
</body>
</html>`,
      path: null,
      points: 3
    };
  }

  cmdSsh(args) {
    if (args.length === 0) {
      return { output: 'ssh: missing host operand', path: null };
    }
    return {
      output: `ssh: connect to host ${args[0]} port 22: Connection refused
(This is a simulated environment - SSH connections are not available)`,
      path: null,
      points: 2
    };
  }

  cmdHistory() {
    return {
      output: `    1  ls
    2  cd /home/ghost
    3  cat welcome.txt
    4  pwd
    5  help`,
      path: null,
      points: 1
    };
  }

  cmdMan(args) {
    if (args.length === 0) {
      return { output: 'What manual page do you want?', path: null };
    }
    return {
      output: `NAME
       ${args[0]} - manual page for ${args[0]}

SYNOPSIS
       ${args[0]} [OPTIONS]

DESCRIPTION
       This is a simulated manual page.
       Type 'help' for available commands.`,
      path: null,
      points: 2
    };
  }

  cmdTutorial() {
    return {
      output: `🎃 Terminal Tutorial
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Lesson 1: Navigation
  pwd              - See where you are
  ls               - List files
  cd <directory>   - Change directory
  cd ..            - Go up one level
  cd ~             - Go to home directory

Lesson 2: File Operations
  cat <file>       - Read file contents
  head <file>      - First 10 lines
  tail <file>      - Last 10 lines
  find . -name "*" - Find files

Lesson 3: System Info
  whoami           - Your username
  hostname         - Computer name
  uname -a         - System details
  ps               - Running processes

🎯 Challenge: Find the hidden flag!
Hint: Look in the secrets directory...

Type commands to practice! Points are awarded for each command.`,
      path: null,
      points: 5
    };
  }

  cmdTools() {
    return {
      output: `🖥️ HauntHub Terminal Simulator - Available Tools
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 TOTAL: 41 Commands Available

📁 FILE SYSTEM (8 tools)
  1.  ls          - List directory contents
  2.  cd          - Change directory
  3.  pwd         - Print working directory
  4.  cat         - Display file contents
  5.  mkdir       - Create directory
  6.  touch       - Create empty file
  7.  rm          - Remove file
  8.  find        - Find files

📝 TEXT PROCESSING (5 tools)
  9.  echo        - Print text
  10. grep        - Search in files
  11. head        - Show first lines
  12. tail        - Show last lines
  13. wc          - Count words/lines/characters

💻 SYSTEM INFO (8 tools)
  14. whoami      - Current user
  15. hostname    - System hostname
  16. date        - Current date/time
  17. uname       - System information
  18. ps          - Process list
  19. top         - System monitor
  20. df          - Disk usage
  21. free        - Memory usage

🌐 NETWORK (5 tools)
  22. ifconfig    - Network interfaces
  23. ping        - Ping a host
  24. wget        - Download file
  25. curl        - Transfer data
  26. ssh         - SSH connection

🔐 SECURITY TOOLS (11 tools) ⭐ HIGH POINTS!
  27. nmap        - Network scanner (5 pts)
  28. metasploit  - Exploitation framework (10 pts)
  29. msfconsole  - Metasploit console (10 pts)
  30. sqlmap      - SQL injection tool (10 pts)
  31. burpsuite   - Web vulnerability scanner (8 pts)
  32. wireshark   - Packet analyzer (7 pts)
  33. hydra       - Password cracker (8 pts)
  34. john        - John the Ripper (8 pts)
  35. nikto       - Web server scanner (7 pts)
  36. aircrack-ng - WiFi security tool (9 pts)
  37. gobuster    - Directory brute-forcer (6 pts)
  38. hashcat     - Password recovery (9 pts)

📚 UTILITIES (4 tools)
  39. history     - Command history
  40. man         - Manual pages
  41. tutorial    - Interactive tutorial
  42. help        - Show all commands
  43. clear       - Clear screen

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💡 TIP: Security tools award the most points!
🎃 Type 'help' for detailed command descriptions
🔍 Type 'tutorial' for a guided learning experience
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      path: null,
      points: 3
    };
  }

  // Advanced Security Tools
  cmdNmap(args) {
    const target = args[0] || '192.168.1.1';
    return {
      output: `Starting Nmap 7.94 ( https://nmap.org )
Nmap scan report for ${target}
Host is up (0.0012s latency).
Not shown: 995 closed ports
PORT     STATE SERVICE
22/tcp   open  ssh
80/tcp   open  http
443/tcp  open  https
3306/tcp open  mysql
8080/tcp open  http-proxy

Nmap done: 1 IP address (1 host up) scanned in 2.34 seconds`,
      path: null,
      points: 5
    };
  }

  cmdMetasploit(args) {
    return {
      output: `       =[ metasploit v6.3.40-dev                          ]
+ -- --=[ 2376 exploits - 1234 auxiliary - 413 post       ]
+ -- --=[ 1391 payloads - 46 encoders - 11 nops           ]
+ -- --=[ 9 evasion                                       ]

msf6 > use exploit/multi/handler
msf6 exploit(multi/handler) > set payload windows/meterpreter/reverse_tcp
msf6 exploit(multi/handler) > exploit

[*] Started reverse TCP handler on 192.168.1.100:4444
[*] Sending stage (175686 bytes) to 192.168.1.50
[*] Meterpreter session 1 opened

meterpreter > sysinfo
Computer        : TARGET-PC
OS              : Windows 10 (10.0 Build 19044)
Architecture    : x64
System Language : en_US
Meterpreter     : x86/windows

(This is a simulation - no actual exploitation occurred)`,
      path: null,
      points: 10
    };
  }

  cmdBurpsuite(args) {
    return {
      output: `Burp Suite Professional v2023.10.3.7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[+] Proxy listening on 127.0.0.1:8080
[+] Intercepting HTTP/HTTPS traffic
[+] Spider running on target: http://example.com

Discovered endpoints:
  /admin
  /api/users
  /login
  /dashboard

Vulnerabilities found:
  [HIGH] SQL Injection in /api/users?id=
  [MEDIUM] XSS in /search?q=
  [LOW] Missing security headers

(This is a simulation for training purposes)`,
      path: null,
      points: 8
    };
  }

  cmdWireshark(args) {
    return {
      output: `Wireshark 4.0.10 - Network Protocol Analyzer
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Capturing on eth0...

Frame 1: 74 bytes on wire
Ethernet II, Src: 00:0c:29:3a:2b:1c, Dst: ff:ff:ff:ff:ff:ff
Internet Protocol Version 4, Src: 192.168.1.100, Dst: 192.168.1.255
Transmission Control Protocol, Src Port: 54321, Dst Port: 80

Frame 2: 1514 bytes on wire
Ethernet II, Src: 00:0c:29:3a:2b:1c, Dst: 00:50:56:c0:00:08
Internet Protocol Version 4, Src: 192.168.1.100, Dst: 93.184.216.34
Hypertext Transfer Protocol
  GET /index.html HTTP/1.1
  Host: example.com
  User-Agent: Mozilla/5.0

Packets captured: 1,234
Displayed: 1,234 (100%)`,
      path: null,
      points: 7
    };
  }

  cmdSqlmap(args) {
    const target = args[0] || 'http://target.com/page?id=1';
    return {
      output: `        ___
       __H__
 ___ ___[']_____ ___ ___  {1.7.11#stable}
|_ -| . [']     | .'| . |
|___|_  ["]_|_|_|__,|  _|
      |_|V...       |_|   https://sqlmap.org

[*] starting @ 10:00:00

[10:00:01] [INFO] testing connection to the target URL
[10:00:02] [INFO] testing if the target URL content is stable
[10:00:03] [INFO] target URL content is stable
[10:00:04] [INFO] testing if GET parameter 'id' is dynamic
[10:00:05] [INFO] GET parameter 'id' appears to be dynamic
[10:00:06] [INFO] heuristic (basic) test shows that GET parameter 'id' might be injectable
[10:00:07] [INFO] testing for SQL injection on GET parameter 'id'
[10:00:08] [INFO] GET parameter 'id' is 'MySQL >= 5.0 AND error-based' injectable

available databases [3]:
[*] information_schema
[*] mysql
[*] webapp_db

(This is a simulation - no actual SQL injection performed)`,
      path: null,
      points: 10
    };
  }

  cmdHydra(args) {
    const target = args[0] || 'ssh://192.168.1.50';
    return {
      output: `Hydra v9.5 (c) 2023 by van Hauser/THC
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[DATA] max 16 tasks per 1 server
[DATA] attacking ${target}
[22][ssh] host: 192.168.1.50   login: admin   password: password123
[22][ssh] host: 192.168.1.50   login: root    password: toor
[STATUS] 2.00 tries/min, 2 tries in 00:01h

[SUMMARY] 2 valid passwords found:
  admin:password123
  root:toor

(This is a simulation - no actual brute force attack performed)`,
      path: null,
      points: 8
    };
  }

  cmdJohnTheRipper(args) {
    return {
      output: `John the Ripper 1.9.0-jumbo-1
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Loaded 5 password hashes with 5 different salts (md5crypt [MD5 32/64])

Press 'q' or Ctrl-C to abort, almost any other key for status

password123      (user1)
qwerty           (user2)
letmein          (user3)
admin123         (admin)

4g 0:00:00:12 DONE (2025-11-19 10:00) 0.3225g/s 45678p/s 45678c/s
Use the "--show" option to display all of the cracked passwords

(This is a simulation for training purposes)`,
      path: null,
      points: 8
    };
  }

  cmdNikto(args) {
    const target = args[0] || 'http://target.com';
    return {
      output: `- Nikto v2.5.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
+ Target IP:          93.184.216.34
+ Target Hostname:    ${target}
+ Target Port:        80
+ Start Time:         2025-11-19 10:00:00
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

+ Server: Apache/2.4.41 (Ubuntu)
+ The anti-clickjacking X-Frame-Options header is not present.
+ The X-Content-Type-Options header is not set.
+ No CGI Directories found (use '-C all' to force check all possible dirs)
+ Apache/2.4.41 appears to be outdated (current is at least Apache/2.4.54)
+ /admin/: Admin login page/section found.
+ /backup/: Backup directory found.
+ /config.php: PHP configuration file found.

+ 7545 requests: 0 error(s) and 12 item(s) reported on remote host
+ End Time:           2025-11-19 10:05:23 (323 seconds)

(This is a simulation for training purposes)`,
      path: null,
      points: 7
    };
  }

  cmdAircrackNg(args) {
    return {
      output: `Aircrack-ng 1.7
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[00:00:00] Tested 12847 keys (got 5678 IVs)

   KB    depth   byte(vote)
    0    0/  1   12(7936) 34(7680) 56(7424) 78(7168) 9A(6912)
    1    0/  1   AB(8192) CD(7936) EF(7680) 01(7424) 23(7168)
    2    0/  1   45(8448) 67(8192) 89(7936) AB(7680) CD(7424)

                     KEY FOUND! [ 12:34:56:78:9A:AB:CD:EF:01:23:45:67:89 ]

Decrypted correctly: 100%

(This is a simulation - no actual WiFi cracking performed)`,
      path: null,
      points: 9
    };
  }

  cmdGobuster(args) {
    const target = args[0] || 'http://target.com';
    return {
      output: `===============================================================
Gobuster v3.6
by OJ Reeves (@TheColonial) & Christian Mehlmauer (@firefart)
===============================================================
[+] Url:                     ${target}
[+] Method:                  GET
[+] Threads:                 10
[+] Wordlist:                /usr/share/wordlists/dirb/common.txt
[+] Status codes:            200,204,301,302,307,401,403
===============================================================
Starting gobuster in directory enumeration mode
===============================================================
/admin                (Status: 301) [Size: 312]
/api                  (Status: 200) [Size: 1234]
/backup               (Status: 403) [Size: 278]
/config               (Status: 403) [Size: 278]
/dashboard            (Status: 302) [Size: 0]
/login                (Status: 200) [Size: 2456]
/uploads              (Status: 301) [Size: 314]
===============================================================
Finished
===============================================================

(This is a simulation for training purposes)`,
      path: null,
      points: 6
    };
  }

  cmdHashcat(args) {
    return {
      output: `hashcat (v6.2.6) starting...

* Device #1: NVIDIA GeForce RTX 3080, 10240 MB

Hashmode: 0 - MD5

Dictionary cache built:
* Filename..: rockyou.txt
* Passwords.: 14344392
* Bytes.....: 139921507
* Keyspace..: 14344385

5f4dcc3b5aa765d61d8327deb882cf99:password
e10adc3949ba59abbe56e057f20f883e:123456
25d55ad283aa400af464c76d713c07ad:12345678
d8578edf8458ce06fbc5bb76a58c5ca4:qwerty

Session..........: hashcat
Status...........: Cracked
Hash.Mode........: 0 (MD5)
Time.Started.....: Tue Nov 19 10:00:00 2025
Speed.#1.........:  8945.2 MH/s
Recovered........: 4/4 (100.00%)

(This is a simulation for training purposes)`,
      path: null,
      points: 9
    };
  }
}

export default new TerminalSimulator();
