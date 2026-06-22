# 🛡️ SpamShield AI

An AI-powered spam email detection application that analyzes email content and determines whether an email is **Spam** or **Legitimate (Ham)** using the **Google Gemini API**.

## 🚀 Overview

SpamShield AI is a web application designed to help users identify suspicious, fraudulent, or unwanted emails. Users can paste an email into the application, and the system leverages Google's Gemini AI model to analyze the content and classify it.

The project aims to provide a simple, fast, and intelligent way to improve email security awareness.

---

## ✨ Features

* 📧 Detects spam and legitimate emails
* 🤖 Powered by Google Gemini API
* ⚡ Real-time email analysis
* 🎯 Provides classification results instantly
* 🖥️ User-friendly interface
* 🔒 Secure API key management using environment variables
* 📱 Responsive design



## 📂 Project Structure

```text
SpamShield-AI/
│
├── src/
├── server.ts
├── package.json
├── .env
├── vite.config.ts
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/anujkush2431393/SpamShield-AI.git
```

### 2. Navigate to the project directory

```bash
cd SpamShield-AI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```env
GEMINI_API_KEY=your_gemini_api_key
```

### 5. Run the development server

```bash
npm run dev
```

### 6. Start the backend server

```bash
npm start
```

---

## 📧 How It Works

1. User enters or pastes an email.
2. The frontend sends the email content to the backend.
3. The backend sends the content to Google Gemini API.
4. Gemini analyzes the email.
5. The application returns whether the email is:

* 🚨 Spam
* ✅ Legitimate (Ham)

---

## 🔐 Environment Variables

Create a `.env` file and add:

```env
GEMINI_API_KEY=your_api_key
```

**Important:** Never expose your API key publicly or commit it to GitHub.

---


---

## 👨‍💻 Author

Anuj Kushwaha

---

