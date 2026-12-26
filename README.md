# 🛡️ CyberShield – Your Digital Safety Companion

**CyberShield** is an AI-powered digital safety awareness platform designed to help users identify online threats, recognize scams, and develop safer internet habits.

It combines AI-powered analysis, URL threat detection, educational resources, and interactive tools to promote cybersecurity awareness.

🌐 **Live Website:** https://cybershield-deployment.vercel.app

💻 **GitHub Repository:** https://github.com/nandini9740/CyberShield

---

## 🎯 Project Objectives

- Promote cybersecurity awareness among internet users.
- Help identify suspicious URLs and potential online threats.
- Detect phishing messages and fraudulent content.
- Provide AI-powered cybersecurity assistance.
- Educate users about common online scams.
- Encourage safe digital practices.

## ✨ Key Features

### 1. URL Threat Scanner
- Scans website URLs using VirusTotal.
- Displays threat analysis results.
- Helps users identify potentially malicious websites.

### 2. AI Message Checker
- Analyzes suspicious messages using Groq AI.
- Identifies possible phishing attempts and scam indicators.
- Explains why a message may be dangerous.

### 3. AI Cyber Safety Chatbot
- Provides AI-powered cybersecurity guidance.
- Answers questions about online safety.
- Includes voice input and text-to-speech assistance.

### 4. Learning Centre
Provides educational content about:
- Phishing Attacks
- UPI & Payment Fraud
- Online Shopping Scams
- Job & Investment Scams

### 5. Cyber Safety Quiz
- Interactive cybersecurity questions.
- Evaluates user knowledge.
- Displays quiz scores.

### 6. Dashboard
- Displays security activity statistics.
- Shows recent activities.
- Provides an overview of security checks.

### 7. Scan History
- Stores previous URL scans and message checks.
- Maintains chatbot activity history.
- Supports deleting individual records.

### 8. Achievements
- Awards badges for completing security activities.
- Tracks user progress.

### 9. Multilingual Support
- English and Kannada interface support.

### 10. Firebase Authentication
- User registration and login.
- Secure user-specific history storage.
- Firebase Firestore integration.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Next.js | Frontend and backend framework |
| React.js | User interface |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive design |
| Firebase Authentication | User authentication |
| Firebase Firestore | Cloud database |
| Groq API | AI-powered analysis and chatbot |
| VirusTotal API | URL threat analysis |
| Vercel | Website deployment |
| GitHub | Source code management |

## 🏗️ Project Architecture

The application follows a client-server architecture.

1. Users interact with the CyberShield web interface.
2. Next.js API routes handle backend requests.
3. Groq API provides AI-powered responses and message analysis.
4. VirusTotal API analyzes submitted URLs.
5. Firebase Authentication manages user accounts.
6. Firestore stores user-specific activity history.
7. Vercel hosts the deployed application.

## 📂 Project Structure

```text
CyberSafetyAwareness/
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── analyze-message/
│   │   │   ├── chatbot/
│   │   │   └── scan-url/
│   │   │
│   │   ├── achievements/
│   │   ├── chatbot/
│   │   ├── dashboard/
│   │   ├── history/
│   │   ├── learn/
│   │   ├── login/
│   │   ├── message-checker/
│   │   ├── quiz/
│   │   ├── scan-url/
│   │   └── page.tsx
│   │
│   ├── components/
│   └── lib/
│
├── public/
├── .env.local
├── package.json
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Firebase account
- Groq API account
- VirusTotal API account

### Step 1: Clone the repository

```bash
git clone https://github.com/nandini9740/CyberShield.git
```

### Step 2: Open the project

```bash
cd CyberShield
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Configure environment variables

Create a `.env.local` file in the project root directory.

Add the following variables with your own credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=

GROQ_API_KEY=
VIRUSTOTAL_API_KEY=
```

**Important:** Never upload `.env.local` or expose API keys in public repositories.

### Step 5: Run the development server

```bash
npm run dev
```

Open the following address in your browser:

http://localhost:3000

## 🚀 Deployment

CyberShield is deployed using Vercel.

**Live Application:** https://cybershield-deployment.vercel.app

The GitHub repository is connected to Vercel for automatic deployment when changes are pushed to the production branch.

## 🔐 Security

- Firebase Authentication protects user accounts.
- Firestore security rules restrict access to individual users' history.
- Groq and VirusTotal API keys are configured as server-side environment variables.
- Input validation is implemented in API routes.

## 🎓 Project Outcome

CyberShield aims to make digital safety awareness accessible through AI-powered assistance, practical threat detection, and interactive cybersecurity education.

It helps users become more aware of online threats and make safer decisions while using the internet.

---

**Developed as a cybersecurity awareness project.**

🛡️ *CyberShield – Stay Alert. Stay Protected. Think Before You Click.*
## 📸 Application Screenshots

### 1. Homepage
![CyberShield Homepage](screenshots/homepage.png)

### 2. URL Threat Scanner
![URL Scanner](screenshots/url-scanner.png)

### 3. AI Message Checker
![Message Checker](screenshots/message-checker.png)

### 4. AI Cyber Safety Chatbot
![AI Chatbot](screenshots/chatbot.png)

### 5. Learning Centre
![Learning Centre](screenshots/learning-centre.png)

### 6. Dashboard
![Dashboard](screenshots/dashboard.png)

### 7. Scan History
![Scan History](screenshots/history.png)

### 8. Achievements
![Achievements](screenshots/achievements.png)