# ♥ CardioRisk — ASCVD Risk Calculator & Prevention Plan

A mobile app (iOS & Android) that calculates your 10-year cardiovascular risk using the **ACC/AHA Pooled Cohort Equations** (Goff 2014) and generates a personalized, evidence-based prevention plan.

## What It Does

- **Calculates 10-year ASCVD risk** using the full published Pooled Cohort Equations with all interaction terms from Table A (Goff DC Jr et al, Circulation 2014)
- **Identifies individual risk factors** based on current clinical guidelines
- **Generates a personalized prevention plan** citing landmark trials (SPRINT, PREDIMED, EMPA-REG, SELECT, etc.)
- Works on **iPhone, Android, and web**

## ⚠️ Disclaimer

This app is for **educational purposes only**. It is not a substitute for professional medical advice. Always consult a qualified healthcare provider.

---

## 🚀 Complete Beginner's Guide: How to Get This Running

Don't worry if you've never used a terminal before — follow these steps exactly.

### Step 1: Install the Required Software

You need 3 things installed on your computer:

#### A) Node.js (the engine that runs the app)
1. Go to **https://nodejs.org**
2. Click the big green **"LTS"** download button
3. Run the installer, click Next/Continue through everything
4. Done!

#### B) Git (to upload code to GitHub)
1. Go to **https://git-scm.com/downloads**
2. Download for your operating system (Mac/Windows)
3. Run the installer with default settings
4. Done!

#### C) Expo Go app (to run the app on your phone)
1. On your **iPhone**: Search "Expo Go" in the App Store and install it
2. On your **Android**: Search "Expo Go" in the Google Play Store and install it

### Step 2: Open the Terminal

- **On Mac**: Press `Cmd + Space`, type "Terminal", press Enter
- **On Windows**: Press the Windows key, type "cmd", click "Command Prompt"

You'll see a text window with a blinking cursor. This is where you type commands.

### Step 3: Get the App Files Ready

First, navigate to your Desktop (type this and press Enter):

```
cd Desktop
```

Now, create a folder and put the app files in it. You have two options:

**Option A — If you downloaded the ZIP from Claude:**
1. Unzip the `cardiorisk-app` folder onto your Desktop
2. In the terminal, type:
```
cd cardiorisk-app
```

**Option B — If you already pushed to GitHub (see Step 5):**
```
git clone https://github.com/YOUR-USERNAME/cardiorisk-app.git
cd cardiorisk-app
```

### Step 4: Install Dependencies & Run

Type these commands one at a time, pressing Enter after each:

```
npm install
```

Wait for it to finish (might take 1-2 minutes), then:

```
npx expo start
```

You'll see a **QR code** in the terminal!

📱 **On your phone:**
- **iPhone**: Open your normal Camera app and point it at the QR code. Tap the notification that appears.
- **Android**: Open the Expo Go app and tap "Scan QR Code"

The app will load on your phone! 🎉

### Step 5: Upload to GitHub

#### Create a GitHub account (if you don't have one):
1. Go to **https://github.com** and sign up

#### Create a new repository:
1. Click the **"+"** button in the top-right corner of GitHub
2. Click **"New repository"**
3. Name it: `cardiorisk-app`
4. Leave it as **Public** (or Private if you prefer)
5. **Do NOT** check "Add a README" (we already have one)
6. Click **"Create repository"**

#### Push your code (type these in the terminal):

```
git init
git add .
git commit -m "Initial commit: CardioRisk ASCVD calculator"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/cardiorisk-app.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

It may ask for your GitHub username and password. For the password, you'll need a **Personal Access Token** — GitHub will guide you through creating one.

### Step 6 (Optional): Build a Standalone App

To create an actual installable app (not just through Expo Go):

```
npx expo install expo-dev-client
npx eas build --platform android
npx eas build --platform ios
```

Note: iOS builds require an Apple Developer account ($99/year). Android builds can be installed directly.

---

## 📁 Project Structure

```
cardiorisk-app/
├── app/
│   ├── _layout.js      ← Navigation setup
│   ├── index.js         ← Main input form screen
│   └── results.js       ← Results, risk factors & plan
├── utils/
│   ├── ascvd.js         ← PCE calculation engine (Goff 2014)
│   ├── riskFactors.js   ← Individual risk factor analysis
│   └── preventionPlan.js ← Evidence-based plan generator
├── app.json             ← Expo configuration
├── package.json         ← Dependencies
└── README.md            ← This file
```

## 📖 Clinical References

- Goff DC Jr et al. 2013 ACC/AHA Guideline on the Assessment of Cardiovascular Risk. *Circulation*. 2014;129(suppl 2):S49-S73.
- Arnett DK et al. 2019 ACC/AHA Guideline on Primary Prevention of Cardiovascular Disease. *Circulation*. 2019;140(11):e596-e646.
- SPRINT Research Group. NEJM. 2015;373(22):2103-2116.
- Estruch R et al (PREDIMED). NEJM. 2013;368(14):1279-1290.
- Zinman B et al (EMPA-REG). NEJM. 2015;373(22):2117-2128.
- Lincoff AM et al (SELECT). NEJM. 2023;389(24):2221-2232.

## License

MIT — Free to use, modify, and distribute. Not for clinical use without physician supervision.
