# Blockchain-Based Degree Verification Platform (Demo)

A student project built with Next.js and React. Institutions can issue digital degree credentials and employers can verify them by credential ID. Issued records include a QR code and demo fingerprint.

## Features
- Dashboard and record count
- Issue credentials using a form
- Credential list
- QR code for every credential
- Verify credential by ID
- Demo data saved in browser localStorage
- Responsive design

## Run locally
1. Install Node.js (LTS).
2. Extract this folder.
3. Open this folder in VS Code.
4. Open Terminal and run:
   ```bash
   npm install
   npm run dev
   ```
5. Visit http://localhost:3000

## Demo credential
`DVP-2026-001`

## Important project limitation
This is a frontend prototype. It uses browser localStorage and a demonstration hash—not a real blockchain, secure backend, university authentication, or production-grade cryptographic verification. For a real deployment, connect a backend/database and smart contract (for example, Solidity on an Ethereum-compatible network), store only hashes on-chain, and protect issuer accounts.
