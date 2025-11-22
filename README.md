# 🛡️ Walrus Sentinel

> **The Decentralized Phishing Protection Layer powered by Walrus Protocol.**
> *Built for Walrus Haulout Hackathon 2025*

## 💡 What is it?
**Walrus Sentinel** is a Chrome Browser Extension that protects Web3 users from phishing attacks, malicious dApps, and wallet drainers.

Unlike traditional security tools that rely on centralized servers (which can be censored or shut down), Walrus Sentinel retrieves threat intelligence directly from **decentralized Walrus Blobs**.

## 🚀 Key Features

* **Unstoppable Data:** Security lists are stored on the Walrus Network, ensuring they remain immutable and censorship-resistant.
* **Real-Time Protection:** Instantly blocks access to known malicious URLs.
* **Privacy First:** No centralized server tracks your browsing history.
* **Future Ready:** Includes a prototype UI for an **"Incentivized Security Marketplace"** where White Hat Hackers can earn **SUI** tokens for reporting risks.

## ⚙️ How it Works (Architecture)

1.  **User visits a website** (e.g., `google.com` for demo purposes).
2.  **Extension wakes up** via `content.js`.
3.  **Background Script** fetches the latest "Risk Database" JSON from a **Walrus Blob**.
4.  **Instant Check:** If the URL matches the blocklist, a full-screen warning overlay blocks the site.

## 🛠️ Installation & Testing

Since this is a Hackathon MVP, it runs in **Developer Mode**:

1.  Clone this repository or download the ZIP.
2.  Open Chrome and go to `chrome://extensions`.
3.  Enable **"Developer mode"** (top right toggle).
4.  Click **"Load unpacked"**.
5.  Select the `Walrus-Sentinel` folder.

### ✅ Test Scenario
To see the protection in action:
1.  Open the extension.
2.  Visit **`google.com`**.
3.  **Result:** You will see the Red Warning Screen (Simulated Risk).
4.  Click the extension icon and check the **"White Hat Hacker Zone"** button to see the future vision of the project.

## 🗺️ Roadmap: Incentivized Security

We are building a decentralized economy for security researchers.

* **Phase 1 (Current):** Browser Extension + Walrus Data Fetching.
* **Phase 2:** Smart Contract Integration. Hackers submit URLs -> Validators check -> **Reward in SUI**.
* **Phase 3:** fully DAO-governed threat intelligence.

---
*Powered by Walrus Decentralized Storage* 🦭