# 🎮 New Rooms Quick Start Guide

## 🎉 TWO NEW ROOMS ADDED!

### 🔒 Password Vault
**What it does:** Teaches password security through analysis and challenges

**How to play:**
1. Go to mansion
2. Click "Password Vault" (purple lock icon)
3. Choose mode:
   - **Analyze:** Test any password's strength
   - **Challenge:** Identify weak vs strong passwords

**Scoring:** 12 points per correct challenge

---

### 🦠 Malware Laboratory
**What it does:** Teaches malware detection through file analysis

**How to play:**
1. Go to mansion
2. Click "Malware Laboratory" (orange bug icon)
3. Review file details and behaviors
4. Classify as Malware or Safe

**Scoring:** 15 points per correct analysis

---

## 🚀 HOW TO START

### Step 1: Restart Backend
```bash
# Stop backend (Ctrl+C)
cd server
npm run dev
```
**Wait for:** `🎃 HauntHub server running on port 3000`

### Step 2: Frontend Auto-Reloads
If not, restart:
```bash
npm run dev
```

### Step 3: Play!
1. Open: http://localhost:5173
2. Login with your credentials
3. Enter the mansion
4. **See all 4 rooms now available!**

---

## 🎯 QUICK TEST

### Test Password Vault:
```
1. Click "Password Vault"
2. Try analyzing: "password123"
3. Should show: WEAK, score ~20/100
4. Click "Generate Strong Password"
5. Should create a strong password
6. Try Challenge Mode
7. Identify if password is weak/strong
```

### Test Malware Laboratory:
```
1. Click "Malware Laboratory"
2. Review the file sample
3. Read the behaviors
4. Classify as Malware or Safe
5. Get feedback and explanation
```

---

## 📊 ALL 4 ROOMS

| Room | Icon | Color | Points | Status |
|------|------|-------|--------|--------|
| Phishing Crypt | 📧 | Orange | 10 | ✅ Ready |
| Network Chamber | 🌐 | Green | 15 | ✅ Ready |
| Password Vault | 🔒 | Purple | 12 | ✅ NEW! |
| Malware Laboratory | 🦠 | Orange | 15 | ✅ NEW! |

---

## 🎓 WHAT YOU'LL LEARN

### Password Vault:
- Password strength factors
- Common password mistakes
- Pattern recognition
- Best practices
- How to create strong passwords

### Malware Laboratory:
- File behavior analysis
- Malware types (Ransomware, Spyware, Trojan, etc.)
- Threat severity levels
- Indicators of compromise
- Safe vs malicious software

---

## 🏆 SCORING

**Maximum points per session:**
- Phishing Crypt: 10 points
- Network Chamber: 15 points
- Password Vault: 12 points
- Malware Laboratory: 15 points
- **Total: 52 points per round!**

---

## 🐛 TROUBLESHOOTING

### Rooms don't show up?
**Solution:** Restart backend server
```bash
cd server
npm run dev
```

### Can't access rooms?
**Solution:** Make sure you're logged in

### Getting errors?
**Solution:** Check both consoles (browser F12 and server terminal)

---

## 🎉 ENJOY!

You now have **4 complete cybersecurity training rooms**!

Have fun learning and competing! 👻🚀
