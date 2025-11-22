# 🧪 Terminal Simulator Test Guide

## Quick Start

### 1. Restart Server
```bash
cd server
npm start
```

### 2. Access Terminal
1. Login to HauntHub
2. Navigate to mansion
3. Click "Terminal Simulator" (green terminal icon)

## Test Scenarios

### ✅ Basic Navigation
```bash
pwd                    # Should show: /home/ghost or ~
ls                     # Should list: welcome.txt, secrets, scripts
cd secrets             # Change to secrets directory
pwd                    # Should show: /home/ghost/secrets
ls                     # Should show: flag.txt
cd ..                  # Go back up
pwd                    # Should show: /home/ghost
```

### ✅ File Reading
```bash
cat welcome.txt        # Should display welcome message
cat secrets/flag.txt   # Should show the flag
ls -la                 # Should show detailed listing
```

### ✅ System Commands
```bash
whoami                 # Should show: ghost
hostname               # Should show: haunthub
date                   # Should show current date/time
uname -a               # Should show system info
ps                     # Should show process list
```

### ✅ Path Resolution
```bash
cd ~                   # Go to home
cd /etc                # Absolute path
cat /etc/passwd        # Read system file
cd ~/secrets           # Home-relative path
pwd                    # Verify location
```

### ✅ Network Commands
```bash
ifconfig               # Show network interfaces
ping google.com        # Ping simulation
wget http://test.com   # Download simulation
curl http://test.com   # HTTP request simulation
```

### ✅ Utilities
```bash
help                   # Show all commands
tutorial               # Show tutorial
history                # Show command history
man ls                 # Show manual page
clear                  # Clear screen (local only)
```

### ✅ Find the Flag Challenge
```bash
cd ~
ls
cd secrets
ls
cat flag.txt
# Should reveal: FLAG{h4unt3d_t3rm1n4l_m4st3r}
```

## Expected Behavior

### ✅ Command Execution
- Commands execute instantly
- Output appears below command
- Prompt updates with new path
- Points increase with each command

### ✅ Error Handling
```bash
cd nonexistent         # Should show: No such file or directory
cat fakefile.txt       # Should show: No such file
invalidcommand         # Should show: command not found
```

### ✅ UI Features
- Terminal auto-scrolls to bottom
- Input field stays focused
- Quick command buttons work
- Score and command count update
- Back button returns to mansion

## Points Verification

Check that points are awarded:
- `whoami` → +1 point
- `ls` → +2 points
- `cat welcome.txt` → +3 points
- `help` → +5 points
- `tutorial` → +5 points

## Common Issues

### Terminal Not Loading
- Check server is running
- Check browser console for errors
- Verify route is registered in server/index.js

### Commands Not Working
- Check backend terminalSimulator.js is loaded
- Check API endpoint /api/terminal/execute
- Verify authentication token

### Path Issues
- Test with absolute paths first: `/home/ghost`
- Then try relative: `secrets`
- Then try home: `~` or `~/secrets`

## Success Criteria

✅ Terminal opens without errors
✅ Welcome message displays
✅ Commands execute and show output
✅ Path changes with cd command
✅ Files can be read with cat
✅ Points increase with commands
✅ All 30+ commands work
✅ Error messages show for invalid commands
✅ UI is responsive and smooth

## 🎃 Terminal is Ready!

If all tests pass, the Terminal Simulator is fully functional and ready for users to master Linux commands!
