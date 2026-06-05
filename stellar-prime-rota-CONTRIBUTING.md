# Contributing to Stellar Prime Rota

Welcome to Stellar Prime Rota — a blockchain-based shift scheduling platform built on the Stellar network using Soroban smart contracts. We are glad you are here.

This guide covers everything you need to start contributing — from setting up your local environment to submitting your first pull request.

---

## Table of Contents
- [About the Project](#about-the-project)
- [Project Architecture](#project-architecture)
- [The Wave Program](#the-wave-program)
- [Getting Started](#getting-started)
- [How to Contribute](#how-to-contribute)
- [Code Standards](#code-standards)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Quality Standards](#quality-standards)
- [Community](#community)
- [Recognition](#recognition)

---

## About the Project

Stellar Prime Rota lets organisations create, track, and deactivate employee work shifts stored immutably on the Stellar blockchain. Every shift is written on-chain via a Soroban smart contract — tamper-proof, permanently auditable, and authenticated via Freighter wallet.

The project is split into three layers:

| Layer | Description |
|---|---|
| `contract/` | Rust/Soroban smart contract — RotaPrimeContract |
| `backend/` | Node.js/Express API — REST interface and Horizon queries |
| `frontend/` | React/TypeScript SPA — shift dashboard and wallet integration |

---

## Project Architecture

```
┌─────────────────────────────────────┐
│         Browser (React SPA)         │
│  Freighter Wallet · Shift Dashboard │
└──────────────┬──────────────────────┘
               │ REST API
┌──────────────▼──────────────────────┐
│       Node.js / Express API         │
│  /api/shifts  /api/health           │
└──────────────┬──────────────────────┘
               │ Soroban RPC
┌──────────────▼──────────────────────┐
│   Soroban Smart Contract (Rust)     │
│   RotaPrimeContract on Stellar      │
└─────────────────────────────────────┘
```

---

## The Wave Program

Stellar Prime Rota uses the **Wave Program** sprint model for contributions:

- Sprints run in fixed cycles announced in Discord
- Maintainers post pre-scoped issues with clear acceptance criteria at the start of each sprint
- Contributors comment to get assigned, build, and submit a PR within the sprint window
- High-quality contributors earn priority access to higher-value issues in future sprints
- Contributions are recognised and rewarded through the Baselight funding infrastructure

---

## Getting Started

### Prerequisites

- Node.js v18+
- Rust + wasm32 target
- Stellar CLI
- Freighter browser wallet extension

### Install Rust WASM target

```bash
rustup target add wasm32-unknown-unknown
```

### Install Stellar CLI

```bash
cargo install --locked stellar-cli
```

### Clone the repo

```bash
git clone https://github.com/baselight-labs/stellar-prime-rota
cd stellar-prime-rota
```

### Build and test the contract

```bash
cd contract
cargo build --target wasm32-unknown-unknown --release
cargo test
```

### Set up and run the backend

```bash
cd backend
npm install
cp .env.example .env   # fill in CONTRACT_ID and ADMIN_SECRET
npm start
```

### Set up and run the frontend

```bash
cd frontend
npm install
cp .env.example .env   # fill in VITE_CONTRACT_ID and VITE_BACKEND_URL
npm run dev
```

Open `http://localhost:5173` and connect Freighter wallet set to Stellar Testnet.

### Deploy contract to Stellar Testnet

```bash
cd contract
cargo build --target wasm32-unknown-unknown --release

stellar contract deploy \
  --wasm target/wasm32-unknown-unknown/release/contract.wasm \
  --source <your-secret-key> \
  --network testnet

stellar contract invoke \
  --id <CONTRACT_ID> \
  --source <your-secret-key> \
  --network testnet \
  -- initialize \
  --admin <ADMIN_ADDRESS>
```

---

## How to Contribute

### 1. Find an issue
Browse open issues labeled `available` or `good-first-issue`. Do not work on unscoped or unlabeled issues.

### 2. Comment before you start
Leave a comment on the issue to express interest. A maintainer will review your profile and assign it to you. Do not start work before being assigned.

### 3. Fork and branch

```bash
git checkout -b feat/your-feature-name
# or
git checkout -b fix/your-bug-name
```

### 4. Build and test
Make your changes, write tests, and ensure everything passes before opening a PR.

### 5. Submit a pull request
Open a PR against the `main` branch. Reference the issue in your PR description:

```
Closes #18
```

Fill in the PR template completely. Incomplete PRs will be closed.

---

## Code Standards

### All layers
- Follow conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `chore:`
- No commented-out code
- No console.log left in production code
- Descriptive variable and function names throughout

### Contract (Rust)
- Run `cargo fmt` before committing
- Run `cargo clippy` and resolve all warnings
- All new contract functions must have unit tests
- Include a security note in your PR for any contract logic change

### Backend (JavaScript/Node.js)
- Follow the existing Express route structure
- All new routes must handle errors explicitly
- New endpoints must be documented in the README
- Test new routes manually before submitting

### Frontend (React/TypeScript)
- Functional components with hooks only
- No inline styles
- All data-fetching components must have loading and error states
- Wallet-dependent actions must handle disconnected wallet state gracefully

---

## Pull Request Guidelines

- One PR per issue
- PRs must pass all CI checks before review
- PRs that do not reference a scoped issue are closed immediately
- Two rejected low-quality PRs result in removal from the Wave Program
- Respond to review feedback within 48 hours

---

## Quality Standards

All contributions must:
- Pass existing test suites
- Include new tests for new functionality
- Follow linting and formatting rules
- Use clear, descriptive commit messages

Smart contract contributions additionally require:
- Full `cargo test` pass covering all new functions
- A brief security note explaining how edge cases are handled

---

## Community

Join our Discord to connect with maintainers and contributors:

- `#announcements` — sprint cycles, releases, new issues
- `#rota-dev` — technical questions for Stellar Prime Rota
- `#general` — introductions and open discussion
- `#showcase` — share your merged work

---

## Recognition

Every merged contributor is:
- Added to `CONTRIBUTORS.md`
- Featured in the sprint summary post
- Ranked on the contributor leaderboard
- Eligible for XLM rewards via Baselight funding pools
- Eligible for higher-value bounties in future sprints

---

## License

By contributing to Stellar Prime Rota you agree that your contributions will be licensed under the MIT License.
