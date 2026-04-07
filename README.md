# FlowCast MVP - Manual

Welcome to **FlowCast**, a decentralized Listen-to-Earn audio storytelling PWA.

This project is built as a monorepo containing a web-based React frontend (`apps/web`) and an Express API backend (`apps/api`). It utilizes Superfluid on the Polygon Amoy testnet.

## Prerequisites

- **Node.js**: v20 or higher
- **pnpm**: v8 or higher (Install with `npm i -g pnpm` if you don't have it)
- **Web3 Wallet**: MetaMask or Rabby Wallet extension installed in your browser
- **Amoy testnet funds**: You will need some Amoy MATIC to pay for gas, and some Amoy Testnet USDCx.

## Project Structure

```text
flowcast/
├── pnpm-workspace.yaml
├── package.json
├── apps/
│   ├── api/  (Express.js mock server serving audio metadata)
│   └── web/  (React/Vite PWA connected to Wagmi + Superfluid)
```

## Running the Application Locally

The monorepo uses `pnpm` workspaces to simplify running both the frontend and backend simultaneously.

1. **Install Dependencies**
   From the root `flowcast` directory:
   ```bash
   pnpm install
   ```

2. **Start the Development Servers**
   To start both the API and Web apps in parallel:
   ```bash
   pnpm run dev
   ```

   - The **API Mock Server** will run at: `http://localhost:3001`
   - The **Web PWA** will start at: `http://localhost:5173`

3. **Open the App**
   Navigate to `http://localhost:5173` in your web browser. 
   *(Note: The app is styled using Tailwind with a mobile-first philosophy, so it looks best when viewed with a narrow viewport simulated in Chrome DevTools or resized window).*

## Testing the FlowCast Experience

1. **Connect Wallet:** Tap the **Connect** button in the top-right corner to link your Web3 wallet (ensure it's switched to the **Polygon Amoy Testnet**).
2. **Listen to a Story:** Select one of the Audio Stories from the Home Feed.
3. **Start Streaming:** Tap the **Play** button. You will be prompted to sign a Superfluid `createFlow` transaction in your wallet.
4. **Creator Dashboard:** Once confirmed, open the **Creator** tab on the bottom menu to see the simulated real-time balance ticker incrementing!
5. **Stop Streaming:** Click the **Pause** button to trigger the `deleteFlow` transaction to end your payment stream.

## Troubleshooting

- **"No stories loading"**: Ensure that the backend server is running successfully on port `3001` without port conflicts.
- **"Network Error" or "Wrong Network"**: Ensure your MetaMask is configured to connect to Polygon Amoy Testnet (Chain ID: `80002`).

