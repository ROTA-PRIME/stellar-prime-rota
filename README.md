# Stellar Prime Rota

A blockchain-based shift scheduling and management application built on the [Stellar](https://stellar.org) network using [Soroban](https://soroban.stellar.org) smart contracts. Stellar Prime Rota lets organisations create, track, and deactivate employee work shifts stored immutably on-chain, with a modern React frontend and a Node.js API layer.

---

## Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Smart Contract](#smart-contract)
- [Backend API](#backend-api)
- [Frontend](#frontend)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Deployment](#deployment)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

Stellar Prime Rota bridges traditional workforce scheduling with blockchain technology:

- **Create shifts** with employee address, role, start time, and end time.
- **View all shifts** in a clean, card-based dashboard.
- **Deactivate shifts** (admin-only) — the record is preserved on-chain but marked inactive.
- **Wallet authentication** via the [Freighter](https://freighter.app) browser extension.
- **On-chain persistence** — shift data lives in a Soroban smart contract on Stellar Testnet (or Mainnet).

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                  Browser (React SPA)            │
│   Freighter Wallet ─── useWallet hook           │
│   Shift UI ─────────── useShifts hook           │
└─────────────────────┬───────────────────────────┘
                      │ REST (fetch)
┌─────────────────────▼───────────────────────────┐
│              Node.js / Express API              │
│   /api/shifts  /api/health  /api/network        │
└─────────────────────┬───────────────────────────┘
                      │ Stellar SDK / Soroban RPC
┌─────────────────────▼───────────────────────────┐
│         Soroban Smart Contract (Rust/WASM)      │
│   RotaPrimeContract on Stellar Network          │
└─────────────────────────────────────────────────┘
```

The app follows a three-tier architecture:

| Layer | Technology | Responsibility |
|-------|-----------|----------------|
| Smart Contract | Rust / Soroban SDK | Immutable shift storage and business logic |
| API | Node.js / Express | REST interface, Horizon queries, future RPC bridge |
| Frontend | React + TypeScript | UI, wallet integration, shift management |

---

## Tech Stack

| Area | Technology |
|------|-----------|
| Blockchain | Stellar Network (Testnet / Mainnet) |
| Smart Contracts | Rust, Soroban SDK v22 |
| Backend | Node.js, Express.js v4 |
| Stellar Integration | @stellar/stellar-sdk v13 |
| Frontend | React v18, TypeScript v5, Vite v5 |
| Wallet | Freighter API v4 |

---

## Smart Contract

Located in [contract/src/lib.rs](contract/src/lib.rs), the `RotaPrimeContract` exposes the following interface:

### Data Structure

```rust
pub struct Shift {
    pub id: u32,
    pub employee: Address,   // Stellar account address
    pub start_time: u64,     // Unix timestamp
    pub end_time: u64,       // Unix timestamp
    pub role: String,        // Job title / role
    pub active: bool,        // Whether the shift is active
}
```

### Contract Methods

| Method | Auth Required | Description |
|--------|--------------|-------------|
| `initialize(admin)` | — | One-time setup, stores admin address and resets counter |
| `add_shift(employee, start_time, end_time, role) -> u32` | Employee | Creates a new shift, returns its ID |
| `get_shift(id) -> Shift` | — | Retrieves a shift by ID |
| `get_count() -> u32` | — | Returns total number of shifts created |
| `deactivate_shift(id)` | Admin | Sets a shift's `active` flag to `false` |

### Building the Contract

```bash
cd contract
cargo build --target wasm32-unknown-unknown --release
```

The compiled WASM artefact will be at `target/wasm32-unknown-unknown/release/contract.wasm`.

### Running Contract Tests

```bash
cd contract
cargo test
```

---

## Backend API

The Express server lives in [backend/src/](backend/src/) and exposes the following endpoints:

### Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/health` | Health check — returns service status and timestamp |
| `GET` | `/api/network` | Stellar network info — latest ledger, base fee |
| `GET` | `/api/shifts` | List all shifts |
| `GET` | `/api/shifts/:id` | Get a single shift by ID |
| `POST` | `/api/shifts` | Create a new shift |
| `DELETE` | `/api/shifts/:id` | Deactivate a shift (sets `active: false`) |

### POST /api/shifts — Request Body

```json
{
  "employee": "G...",
  "start_time": 1700000000,
  "end_time":   1700003600,
  "role": "Engineer"
}
```

### Running the Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm start
```

The server listens on `PORT` (default `3000`).

---

## Frontend

The React SPA lives in [frontend/src/](frontend/src/).

### Key Components

| Component | Description |
|-----------|-------------|
| `Header` | App branding and wallet connection widget |
| `WalletConnect` | Freighter wallet connect / disconnect flow |
| `ShiftCard` | Displays shift details — role, times, active status, deactivate button |
| `AddShiftForm` | Form for creating new shifts (requires wallet connection) |

### Custom Hooks

| Hook | Description |
|------|-------------|
| `useWallet()` | Manages Freighter connection, exposes `publicKey`, `connect`, `disconnect`, `sign` |
| `useShifts()` | Fetches and mutates shift data via the backend API |

### Available Roles

`Engineer` · `Manager` · `Operator` · `Analyst` · `Support` · `Designer`

### Running the Frontend

```bash
cd frontend
npm install
cp .env.example .env   # fill in your values
npm run dev
```

Vite dev server starts on `http://localhost:5173` by default.

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18+
- [Rust](https://www.rust-lang.org/tools/install) + `wasm32-unknown-unknown` target
- [Stellar CLI](https://github.com/stellar/stellar-cli) (for deploying the contract)
- [Freighter wallet](https://freighter.app) browser extension (for the UI)

Install the Rust WASM target:

```bash
rustup target add wasm32-unknown-unknown
```

### Environment Variables

#### Backend — `backend/.env`

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Express server port |
| `NETWORK` | `testnet` | Stellar network (`testnet` or `mainnet`) |
| `HORIZON_URL` | Testnet Horizon URL | Stellar Horizon API endpoint |
| `RPC_URL` | Testnet RPC URL | Soroban RPC endpoint |
| `CONTRACT_ID` | — | Deployed smart contract address |
| `ADMIN_SECRET` | — | Admin account secret key |

#### Frontend — `frontend/.env`

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_CONTRACT_ID` | — | Deployed smart contract address |
| `VITE_RPC_URL` | Testnet RPC URL | Soroban RPC endpoint |
| `VITE_BACKEND_URL` | `http://localhost:3000` | Backend API base URL |
| `VITE_NETWORK` | `testnet` | Network identifier |

### Running Locally

1. **Deploy the smart contract** to Stellar Testnet and note the contract ID.

2. **Start the backend:**

```bash
cd backend
npm install
cp .env.example .env   # add CONTRACT_ID and ADMIN_SECRET
npm start
```

3. **Start the frontend:**

```bash
cd frontend
npm install
cp .env.example .env   # add VITE_CONTRACT_ID
npm run dev
```

4. Open `http://localhost:5173` in your browser and connect your Freighter wallet.

---

## Deployment

### Contract Deployment (Stellar Testnet)

```bash
# Build
cd contract
cargo build --target wasm32-unknown-unknown --release

# Deploy via Stellar CLI
stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/contract.wasm \
  --source <your-secret-key> \
  --network testnet

# Initialize
stellar contract invoke \
  --id <CONTRACT_ID> \
  --source <your-secret-key> \
  --network testnet \
  -- initialize \
  --admin <ADMIN_ADDRESS>
```

### Frontend Build

```bash
cd frontend
npm run build
# Output: frontend/dist/
```

Serve the `dist/` folder from any static host (Vercel, Netlify, Cloudflare Pages, etc.).

---

## Project Structure

```
stellar-prime-rota/
├── contract/                  # Soroban smart contract (Rust)
│   ├── Cargo.toml
│   └── src/
│       └── lib.rs             # RotaPrimeContract
├── backend/                   # Express.js API
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── index.js           # Server entry point
│       ├── routes/
│       │   └── shifts.js      # Shift CRUD routes
│       └── services/
│           └── stellar.js     # Stellar/Horizon service
├── frontend/                  # React + TypeScript SPA
│   ├── package.json
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── index.html
│   ├── .env.example
│   └── src/
│       ├── main.tsx
│       ├── App.tsx
│       ├── components/
│       │   ├── Header.tsx
│       │   ├── WalletConnect.tsx
│       │   ├── ShiftCard.tsx
│       │   └── AddShiftForm.tsx
│       ├── hooks/
│       │   ├── useWallet.ts
│       │   └── useShifts.ts
│       └── lib/
│           └── contract.ts    # Soroban contract utilities
├── Cargo.toml                 # Workspace root
└── README.md
```

---

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push and open a Pull Request.

Please ensure contract changes are accompanied by updated tests (`cargo test`).

---

## License

This project is open source. See [LICENSE](LICENSE) for details.
