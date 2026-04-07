# 1️⃣ Title Slide
**Project Name:** FlowCast  
**Team Name:** [Your Team Name]  
**Members:** [Member Names]

---

# 2️⃣ Problem
### What is the problem?
The traditional audio content industry (podcasts, stories) is centralized and relies on opaque ad-revenue models or high-friction subscriptions. Small creators struggle to monetize from their first listener, and listeners have no direct financial connection to the value they consume.

### Who faces it?
*   **Independent Creators:** Who need immediate, fair compensation for every second of their work.
*   **Listeners:** Who want to support creators without fixed monthly subscriptions or intrusive ads.

---

# 3️⃣ Solution 💡
### Your idea
**FlowCast** is a decentralized "Listen-to-Earn" audio storytelling PWA that enables real-time, second-by-second micro-payments from listeners to creators.

### How it solves the problem
By leveraging the **Superfluid Protocol**, FlowCast replaces static payments with constant "value flows." As soon as a listener hits "Play," a stream of USDCx begins flowing to the creator’s wallet. This ensures perfect monetization for creators and a "pay-for-what-you-consume" model for listeners.

---

# 4️⃣ Features
*   **⏳ Real-Time Micro-Payments:** Uses Superfluid CFAv1 to stream USDCx tokens per second directly to the creator.
*   **📱 Mobile-First PWA:** A lightweight, high-fidelity Progressive Web App designed for a premium mobile listening experience.
*   **📈 Live Creator Dashboard:** Real-time optimistic balance tickers that show earnings accumulating second-by-second.
*   **⚡ Frictionless Demo Mode:** Built-in "Burner Wallet" system that allows instant testing without MetaMask popups or gas-fee friction.

---

# 5️⃣ Tech Stack ⚙️
### Frontend
*   React 18 & Vite
*   Tailwind CSS (Aesthetic UI/UX)
*   Wagmi & Viem (Web3 Integration)
*   Lucide React (Icons)

### Backend
*   Node.js & Express (Audio Metadata API)
*   Superfluid Protocol (Smart Contracts)

### Tools / APIs
*   **Blockchain:** Polygon Amoy Testnet
*   **Local Sandbox:** Hardhat (Network Forking & Local RPC)
*   **Storage:** Public Audio Repositories (SoundHelix)

---

# 6️⃣ Demo / Working
### How it works
1.  **Instant Login:** The app auto-authenticates the user using a local Burner Wallet for a zero-friction start.
2.  **Streaming:** The listener selects a story and hits "Play." A Superfluid Constant Flow Agreement (CFA) is instantly opened.
3.  **Real-Time Earnings:** The listener watches the "Live Streaming" indicator, while the Creator Dashboard updates in real-time as crypto flows in.

---

# 7️⃣ Impact / Future
### Benefits
*   **Zero-Middlemen:** 100% of the stream (minus gas) goes directly to the creator.
*   **Continuous Monetization:** Creators earn for every second played, not just per-view or per-click.
*   **Scalable Rewards:** Future support for "Listen-to-Earn" where advertisers/sponsors can stream rewards *to* active listeners.

### Future improvements
*   **Decentralized Storage:** Migrating audio hosting to IPFS/Arweave for full decentralization.
*   **Dynamic Tiering:** Automatically adjusting flow rates based on listener loyalty or exclusive content access.
*   **Social Tipping:** One-click "Boost" buttons to send one-time Superfluid distributions to creators.
