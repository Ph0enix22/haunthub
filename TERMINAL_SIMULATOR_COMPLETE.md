# 🖥️ Linux Terminal Simulator - Complete!

## Overview

Successfully created a fully functional Linux Terminal Simulator room where users can practice Linux commands in a safe, simulated environment.

## Features

### 🎯 Core Functionality
- **Real-time command execution** - Commands execute instantly
- **Virtual filesystem** - Complete directory structure with files
- **Path navigation** - Full support for cd, pwd, relative/absolute paths
- **Command history** - Track all executed commands
- **Points system** - Earn points for using commands
- **Auto-scrolling terminal** - Always shows latest output
- **Command suggestions** - Quick access buttons for common commands

### 📁 Virtual Filesystem

```
/
├── home/
│   └── ghost/
│       ├── welcome.txt
│       ├── secrets/
│       │   └── flag.txt (🎃 Hidden flag!)
│       └── scripts/
│           └── backup.sh
├── etc/
│   ├── passwd
│   └── hosts
├── var/
│   └── log/
│       └── syslog
└── tmp/
```

### 💻 Supported Commands (30+)

#### File System Navigation
- `ls [options] [path]` - List directory contents
  - `-l` - Long format
  - `-a` - Show hidden files
  - `-la` - Long format with hidden files
- `cd <path>` - Change directory
- `pwd` - Print working directory
- `cat <file>` - Display file contents
- `mkdir <dir>` - Create directory
- `touch <file>` - Create empty file
- `rm <file>` - Remove file
- `find <path> <name>` - Find files

#### Text Processing
- `echo <text>` - Print text
- `grep <pattern> <file>` - Search in files
- `head <file>` - Show first 10 lines
- `tail <file>` - Show last 10 lines
- `wc <file>` - Count words/lines/characters

#### System Information
- `whoami` - Current user (ghost)
- `hostname` - System hostname (haunthub)
- `date` - Current date and time
- `uname [-a]` - System information
- `ps` - Process list
- `top` - System monitor
- `df` - Disk usage
- `free` - Memory usage

#### Network Commands
- `ifconfig` - Network interfaces
- `ping <host>` - Ping a host
- `wget <url>` - Download file (simulated)
- `curl <url>` - Transfer data (simulated)
- `ssh <host>` - SSH connection (simulated)

#### Utility Commands
- `history` - Command history
- `man <command>` - Manual pages
- `tutorial` - Interactive tutorial
- `clear` - Clear screen
- `help` - Show all available commands

## Points System

Commands award points based on complexity:
- Basic commands (whoami, pwd, date): **1 point**
- File operations (ls, cd, echo): **2 points**
- Advanced commands (cat, grep, find): **3 points**
- Help/Tutorial: **5 points**

## Technical Implementation

### Frontend (`src/pages/TerminalRoom.tsx`)
- React component with terminal UI
- Real-time command input and output
- Command history tracking
- Auto-scrolling terminal window
- Stats display (score, command count)
- Quick command buttons

### Backend (`server/services/terminalSimulator.js`)
- Virtual filesystem implementation
- Command parser and executor
- Path resolution (absolute, relative, ~, ..)
- 30+ command implementations
- Points calculation

### API (`server/routes/terminal.js`)
- `POST /api/terminal/execute` - Execute command
- `GET /api/terminal/filesystem` - Get filesystem structure

## UI Features

### Terminal Design
- **Authentic terminal look** - Black background, green text
- **Terminal header** - Red/yellow/green buttons like macOS
- **Command prompt** - `ghost@haunthub:~$` format
- **Syntax highlighting** - Different colors for user, path, command
- **Blinking cursor** - Animated cursor when loading

### Stats Display
- **Score tracker** - Total points earned
- **Command counter** - Number of commands executed
- **Back button** - Return to mansion

### Quick Commands
- Pre-filled command buttons for:
  - `ls -la`
  - `pwd`
  - `whoami`
  - `help`

## Path Resolution

Supports all standard Linux path formats:
- **Absolute paths**: `/home/ghost/secrets`
- **Relative paths**: `secrets/flag.txt`
- **Home directory**: `~` or `~/secrets`
- **Current directory**: `.`
- **Parent directory**: `..`

## Hidden Challenges

### 🎃 Find the Flag
Hidden flag in `/home/ghost/secrets/flag.txt`:
```
FLAG{h4unt3d_t3rm1n4l_m4st3r}
```

Users must navigate the filesystem to discover it!

## Files Created/Modified

### New Files
1. ✅ `src/pages/TerminalRoom.tsx` - Frontend component
2. ✅ `server/services/terminalSimulator.js` - Terminal logic
3. ✅ `server/routes/terminal.js` - API routes

### Modified Files
1. ✅ `src/App.tsx` - Added terminal route
2. ✅ `src/components/RoomSelector.tsx` - Added terminal room
3. ✅ `src/services/api.ts` - Added terminalAPI
4. ✅ `server/index.js` - Registered terminal routes

## Usage

### Starting the Terminal
1. Navigate to mansion
2. Click "Terminal Simulator" room
3. Terminal opens with welcome message

### Example Session
```bash
ghost@haunthub:~$ help
# Shows all available commands

ghost@haunthub:~$ ls
welcome.txt  secrets  scripts

ghost@haunthub:~$ cd secrets
ghost@haunthub:~/secrets$ ls
flag.txt

ghost@haunthub:~/secrets$ cat flag.txt
🎃 FLAG{h4unt3d_t3rm1n4l_m4st3r}

ghost@haunthub:~/secrets$ cd ..
ghost@haunthub:~$ pwd
/home/ghost

ghost@haunthub:~$ tutorial
# Shows interactive tutorial
```

## Educational Value

### Learning Objectives
- Master basic Linux navigation
- Understand filesystem hierarchy
- Practice file operations
- Learn system information commands
- Explore network utilities
- Build command-line confidence

### Skill Progression
1. **Beginner**: ls, cd, pwd, cat
2. **Intermediate**: grep, find, head, tail
3. **Advanced**: ps, top, ifconfig, ssh

## Future Enhancements (Optional)

Potential additions:
- Command history navigation (↑/↓ arrows)
- Tab completion
- Pipe support (`|`)
- Redirection (`>`, `>>`)
- More complex filesystem
- File editing (vi/nano simulation)
- Package management (apt/yum)
- User permissions
- Multiple user sessions
- Challenges/quests

## Testing

### Test Commands
```bash
# Navigation
pwd
ls
cd /home/ghost
cd secrets
cd ..
cd ~

# File operations
cat welcome.txt
cat secrets/flag.txt
ls -la
find . -name "*.txt"

# System info
whoami
hostname
uname -a
ps
top
df
free

# Network
ifconfig
ping google.com
wget http://example.com
curl http://example.com

# Utilities
help
tutorial
history
man ls
```

## Status

✅ **Fully Functional**
- All 30+ commands implemented
- Virtual filesystem working
- Path resolution complete
- Points system active
- UI polished
- No errors

## Integration

The Terminal Simulator is now the **8th training room** in HauntHub:

1. 🎣 Phishing Detection Lab
2. 🌐 Network Traffic Analysis
3. 🔐 Password Vault
4. 🦠 Malware Analysis Lab
5. 🔒 Cryptography Chamber
6. 🎭 Social Engineering Lab
7. ⚔️ Red Team vs Blue Team
8. 🖥️ **Terminal Simulator** ✨

## 🎃 Ready to Command!

The Terminal Simulator provides a safe, interactive environment for learning Linux commands with instant feedback and gamification through the points system!
