# 🔐 PASSVAULT — Real-time Password Strength Analyser (v3.0)

**PASSVAULT** is a sleek, futuristic, cyberpunk-themed web application designed to analyze password security in real time. Built purely with Vanilla HTML5, CSS3, and JavaScript, it provides instant cryptographic evaluation, entropy metrics, estimated cracking times, and a powerful strong password generator.

---

## ✨ Features

- **⚡ Real-Time Strength Meter**: Dynamic circular gauge and 10-segment visual bar providing immediate visual feedback scored from 0 to 10.
- **🧮 Cryptographic Entropy Calculation**: Computes password pool size and total entropy in **bits** based on character diversity.
- **⏱ Estimated Crack Time**: Real-time brute-force cracking time estimation using high-performance attack benchmarks (2 billion guesses/sec).
- **📋 Detailed Security Checklist**: Interactive security checks monitoring length criteria (8+, 16+), character variety, repeating characters (`aaa`), and sequential patterns (`123`, `abc`).
- **📊 Character Breakdown**: Instant counter tracking uppercase letters, numbers, and special symbols.
- **✦ Strong Password Generator**: One-click generation of high-entropy 20-character secure passwords with guaranteed character distribution.
- **🛡 100% Client-Side Privacy**: All processing runs entirely inside your browser. Passwords are never logged, stored, or transmitted over any network.
- **🌌 Sci-Fi UI Aesthetic**: Interactive canvas particle system, animated grid background, CRT scanline effects, and custom glowing CSS themes.

---

## 🚀 How to Run

Since PASSVAULT is built without any external framework dependencies or build steps, running it is instantaneous:

1. **Clone or Download** this repository.
2. Locate `index.html` in the project root directory.
3. Double-click `index.html` to open it in any modern web browser (Chrome, Firefox, Edge, Safari, Brave).

---

## 🛠 Tech Stack & Code Architecture

The project is modularized into dedicated files for clean maintainability:

- **[index.html](file:///d:/Coding/Ruhi%20password%20analyzer/index.html)**: Semantic markup for the UI layout, input controls, gauge SVG, and metric cards.
- **[style.css](file:///d:/Coding/Ruhi%20password%20analyzer/style.css)**: Custom CSS variables, CRT scanlines, glassmorphism, glowing animations, and responsive breakpoints.
- **[script.js](file:///d:/Coding/Ruhi%20password%20analyzer/script.js)**: Canvas particle background animation, entropy algorithms, strength calculations, DOM updates, and password generation logic.

---

## 📐 How the Algorithm Works

### 1. Entropy Calculation
Entropy represents the randomness and unpredictability of a password, calculated as:
$$\text{Entropy (bits)} = L \times \log_2(R)$$
Where:
- $L$ = Length of the password.
- $R$ = Pool size of available characters based on detected character sets:
  - Lowercase (`a-z`): +26
  - Uppercase (`A-Z`): +26
  - Numbers (`0-9`): +10
  - Symbols (`!@#$%...`): +32

### 2. Crack Time Estimation
Crack time estimates how long a computer cluster guessing **2 billion passwords per second** ($2 \times 10^9 \text{ guesses/sec}$) would take to brute-force the password:
$$\text{Seconds} = \frac{R^L}{2 \times 10^9}$$

### 3. Strength Scoring (0 - 10)
Points are awarded based on key security criteria:
- **Base Length**: +2 points for $\ge 8$ chars, +1 point for $\ge 12$ chars, +1 point for $\ge 16$ chars.
- **Character Sets**: +1 for uppercase, +1 for lowercase, +1 for numbers, +2 for symbols.
- **Pattern Penalties**: +0.5 each if free of character repetitions and sequential alphanumeric patterns.

---

## 📄 File Structure

```text
Ruhi password analyzer/
├── index.html       # Application HTML structure
├── style.css        # Cyberpunk visual styles & animations
├── script.js        # Core analysis engine & particle system
└── README.md        # Project documentation
```

---

## 🔒 Security & Privacy Notice

Your passwords are sensitive data. **PASSVAULT is entirely client-side.** It does not use external tracking tools, analytics APIs, or backend server requests. You can safely disconnect from the internet or inspect the source code to verify that your data stays on your machine.
