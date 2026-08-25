# 🛕 SAHASRA PARAYANA YAGNAM (सहस्र पारायण यज्ञम्)
### 🌺 Sri Raja Rajeshwari Sampradaya Pathashala (श्री राजराजेश्वरी सम्प्रदाय पाठशाला)

> **Official Vedic Chanting Portal, Japa Sadhana Mala & Zoom Live Command Center**  
> Tailored for 58+ Enrolled Chanters, Gotra Purnahuti Tracking, and Live Google Sheets Integration.

---

## 🏛️ System Architecture

- **Frontend Tech**: Pure Vanilla Web Stack (HTML5, CSS3 with Vedic Heritage Theme, ES6 JavaScript Modules).
- **Zero Heavy Build Step**: No `npm`, `webpack`, or complex compilation required. Runs out-of-the-box on any static host or web server.
- **State Persistence**: Browser `localStorage` with automated Google Sheets Live Sync (`RosterService.syncWithGoogleSheet`).
- **Audio Synthesizer**: Web Audio API generated Temple Bell chimes (Ghanta Naada) and Tanpura drone (key of D).
- **Backend / Dev Server**: `server.py` (Python 3 standard library with local CORS proxy for Google Sheets live sync).

---

## 📁 Project Structure

```
vidya-parayana/
│
├── index.html               # Main Application Entrypoint & Semantic Views
├── styles.css               # Hindu Vedic Heritage Styling, Torana & Zari Borders
├── logo.png                 # Official Pathashala Emblem
├── server.py                # Python Local Server with Google Sheets Proxy
├── README.md                # Developer & Deployment Documentation
│
└── js/                      # Modular ES6 JavaScript Architecture
    ├── app.js               # Main Application Orchestrator & View Controller
    ├── storage.js           # LocalStorage Persistence & 58 Chanters Default Roster
    ├── auth.js              # Mobile Number + OTP & Gmail Login Gate
    ├── counter.js           # 108 Rudraksha Bead Mala & Sanskrit Japa Counter
    ├── scriptures.js        # Sanskrit Shlokas, Verses & Grantha Library
    ├── analytics.js         # Chanter Progress & Gotra-wise Aggregated Leaderboard
    ├── zoom_session.js      # Host Command Center, Live Broadcast & 1-Click Mass Log
    ├── group_signups.js     # Weekend Lead Chanters Rota (Sat & Sun Sessions)
    ├── roster.js            # Live Google Sheets RFC-4180 CSV Sync Engine
    ├── certificate.js       # Printable High-Resolution Purnahuti Certificates
    ├── audio.js             # Web Audio API Temple Bell & Tanpura Synthesizer
    └── zoom_attendance.js   # Participant Attendance Tracker
```

---

## 🚀 How to Run Locally

### Option 1: Python Dev Server (Recommended)
```bash
# Navigate to the project directory
cd vidya-parayana

# Run the local server
python server.py
```
Open **`http://localhost:8080`** in your browser.

### Option 2: Any Web Server
You can serve the directory using any static web server:
- Node.js: `npx serve .` or `npx http-server`
- PHP: `php -S localhost:8080`
- VS Code: Right-click `index.html` -> **"Open with Live Server"**

---

## 🌐 Production Deployment Options

Because this app uses standard static web technologies, it can be deployed in minutes to:

### 1. GitHub Pages (Free)
1. Push this repository to GitHub.
2. Go to **Settings** -> **Pages** -> Source: `main` branch / root directory.
3. Your site is live at `https://<username>.github.io/<repo-name>/`.

### 2. Netlify / Vercel (Free)
- Drag and drop the project folder into [Netlify Drop](https://app.netlify.com/drop) or deploy via Vercel GitHub integration.

### 3. Firebase Hosting
```bash
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

### 4. Traditional cPanel / Apache / Nginx
- Upload all files (`index.html`, `styles.css`, `logo.png`, `js/`) into `public_html/`.

---

## 🔑 Key Configurations & Credentials

- **Host / Admin PIN**: `108` (Unlock via top-right profile menu -> "👑 Host / Admin Mode").
- **Live Google Sheet Link**:
  `https://docs.google.com/spreadsheets/d/e/2PACX-1vQsd8mmwU1nMWPpcyXVKJetrumUCErky72x9QivMcwvNba2Xpuakr8EJ2BAoJOcpNMDKZKLdVPrtx0R/pub?output=csv`
- **Default Zoom Meeting ID**: `842 1081 0810` (Passcode: `YAGNAM` | Configurable in Host Panel).
- **Demo Login Numbers**: `9727959925` (Siva), `9908799850` (Laxman Rao), `9875632416` (anasuya). Demo OTP: `108108`.

---

## 🕉️ 2-Mode Functional Architecture

1. **Option 1: Individual Parayana (स्वाध्यायः)**:
   - Dedicated strictly to **Personal Shloka Gayatri Japam** (Daily Home Sadhana).
   - 108 Rudraksha Bead Mala Ring, Panchaloha Tap Orb, 1-Tap Daily Submit, and Purnahuti Certificate.

2. **Option 2: Group Parayanam (समष्टि पारायणम् - Zoom Session)**:
   - 4 Weekend Topics: Saturday (Shiva-Vishnu & Vishnu Sahasranamam) & Sunday (Devi Stotras & Lalitha Sahasranamam).
   - Weekend Lead Chanters Rota (3 Lead Chanters on UNMUTE, others on MUTE).
   - Host Live Broadcast Center (Chanters can only join when Host toggles live broadcast ON).
   - Host 1-Click Mass Chants Logger for session attendees.
   - Chanter Progress & Gotra Leaderboard with **`[ 👤 Individual Chanters ]`** and **`[ 🕉️ Gotra-wise Totals ]`** toggle.
