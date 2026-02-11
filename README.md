# 🔐 SFPassCheck - Ultimate Password Strength Checker

![SFPassCheck Banner](https://via.placeholder.com/1200x600/050505/bd34fe?text=SFPassCheck+|+Secure+Password+Analysis)

**SFPassCheck** is a modern, privacy-first password security tool built to analyze password strength, estimate crack times, and detect vulnerabilities in real-time. It features a fully client-side architecture, ensuring your passwords never leave your browser (except for a secure, k-anonymized hash prefix check against data breaches).

## ✨ Features

-   **Deep Analysis**: Calculates bits of entropy and detects common patterns (sequences, repeats, dictionary words).
-   **Security Check**: Integrates with the **Have I Been Pwned** API to check if your password has appeared in known data breaches (using k-Anonymity for privacy).
-   **Crack Time Estimation**: Estimates how long it would take a hacker to crack your password using online throttling vs. offline GPU attacks.
-   **Secure Generator**: Built-in cryptographic password generator with customizable length and character sets.
-   **Interactive UI**:
    -   **Space Theme**: Mesmerizing 3D Galaxy background with rotating planets and sparkles.
    -   **Glassmorphism**: Premium frosted glass aesthetic.
    -   **4 Themes**: Switch instantly between Cyberpunk, Matrix, Sunset, and Ocean color palettes.
    -   **Animations**: Smooth scroll reveals and tactile 3D button interactions.

## 🛠️ Tech Stack

-   **Frontend**: React (TypeScript) + Vite
-   **Styling**: Vanilla CSS (CSS Variables for themes) + Glassmorphism
-   **3D Graphics**: Three.js + React Three Fiber (`@react-three/drei`)
-   **Animations**: Framer Motion
-   **Security Logic**: Custom entropy algorithms + `zxcvbn`-like pattern matching
-   **Icons/Fonts**: Inter & JetBrains Mono

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or higher)
-   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/SFPassCheck.git
    cd SFPassCheck
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

4.  Open `http://localhost:5173` in your browser.

## 🔒 Privacy & Security

SFPassCheck is designed with a **Privacy-First** architecture:
-   **Local Processing**: All strength calculations, pattern matching, and entropy scoring happen entirely in your browser using JavaScript.
-   **Data Breach Check**: We use the **k-Anonymity** model. We only send the *first 5 characters* of your password's SHA-1 hash to the API. This ensures the API provider never knows your actual password.

## 👨‍💻 Developer

**Salmaan Faris Shaik**
-   [LinkedIn](https://www.linkedin.com/in/salmaan-faris-shaik)
-   [Portfolio](https://salmaanportfolio-9caa0.web.app/)
-   Email: faris-@tutamail.com
