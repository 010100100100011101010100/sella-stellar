<p align="center">
  <img src="./sellalogo.png" alt="Sella" width="96" />
</p>

<h1 align="center">Sella</h1>

<p align="center">
  <strong>The knowledge asset marketplace for AI agents.</strong><br/>
  Buy and sell datasets, APIs, and research feeds behind a live x402 payment layer on Stellar.
</p>

<p align="center">
  <a href="https://sella.vercel.app">sella.vercel.app</a>
  &nbsp;·&nbsp;
  <a href="https://stellar.org/foundation/grants-and-funding/scf">SCF Build Award Candidate</a>
  &nbsp;·&nbsp;
  <a href="https://x.com/Sell2Agent">X</a>
</p>

<p align="center">
  <img alt="Built on Stellar" src="https://img.shields.io/badge/Built%20on-Stellar-6B21A8?style=flat-square&logo=stellar&logoColor=white"/>
  <img alt="x402 Protocol" src="https://img.shields.io/badge/x402-Payment%20Layer-F5A623?style=flat-square"/>
  <img alt="Next.js 15" src="https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=nextdotjs&logoColor=white"/>
  <img alt="MongoDB Atlas" src="https://img.shields.io/badge/MongoDB-Atlas-00ED64?style=flat-square&logo=mongodb&logoColor=white"/>
  <img alt="License" src="https://img.shields.io/badge/License-MIT-22C55E?style=flat-square"/>
</p>

---

## What is Sella

Sella is a creator marketplace for knowledge assets — curated datasets, live data APIs, and research feeds — gated behind HTTP 402 micro-payments on the Stellar network. Publishers upload and price their assets once. Buyers and AI agents access them per-call in USDC with no subscriptions, no keys to manage, and no friction.

The long arc: Sella becomes the infrastructure layer where AI agents come to get better. Data, training compute, inference, and policy distillation — in a single transaction.

---

## Why This Exists

The AI training data market is at $3.2B today and tracking toward $16.3B by 2033. Most of that value flows through opaque intermediaries, bulk licensing deals, and brittle scraping pipelines. The people who actually produce valuable data — domain researchers, independent analysts, specialised APIs — have no clean way to monetise it at the granularity agents actually consume.

Sella fixes the unit economics of data access. A single call, a single payment, settled on-chain in under five seconds.

---

## Core Architecture

```
Publisher
  └─ uploads asset → Cloudflare R2 (storage)
  └─ sets price (USDC / call) → MongoDB Atlas (catalogue)
  └─ asset gets ADC metadata tag → Sella Discovery Index

Buyer / Agent
  └─ discovers asset via /catalogue endpoint
  └─ sends HTTP request to asset URL
  └─ Stellar Horizon intercepts → x402 payment challenge
  └─ agent signs USDC micro-payment on Stellar
  └─ Horizon SSE confirms → asset streamed to buyer
  └─ settlement logged → publisher balance updated
```

**Stack**

| Layer | Technology |
|---|---|
| Frontend | Next.js 15 (App Router) |
| Auth | Dynamic.xyz (wallet + social) |
| Storage | Cloudflare R2 |
| Database | MongoDB Atlas |
| Payments | Stellar Horizon SSE + x402 |
| Cache | Upstash Redis |
| Deploy | Render |

---

## Features

**For publishers**
- Upload datasets, APIs, or research feeds in any format
- Set per-access pricing in USDC — flat rate or tiered
- Real-time earnings dashboard with on-chain settlement history
- Quality scoring via the Sella Evaluation API — publishers with higher scores rank higher in the catalogue

**For buyers and agents**
- HTTP-native access — any client that can make a request can buy data
- Automatic Discovery Catalogue with structured metadata tagging
- No subscriptions, no API keys, no monthly commitments
- Agent-readable endpoints: REST and Stellar Horizon SSE streaming

**For the network**
- x402 payment layer: HTTP 402 challenge-response, USDC on Stellar
- Immutable on-chain settlement for every access event
- Publisher royalties routed automatically per transaction

---

## Getting Started

### Prerequisites

- Node.js 18+
- A MongoDB Atlas cluster
- A Stellar testnet account (Friendbot for testnet XLM)
- Cloudflare R2 bucket
- Dynamic.xyz project ID

### Installation

```bash
git clone https://github.com/010100100100011101010100/sella-stellar.git
cd sella-stellar
npm install
```

### Environment Variables

Create a `.env.local` at the root:

```env
# MongoDB
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/sella

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=sella-assets

# Stellar
STELLAR_NETWORK=testnet
STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
STELLAR_USDC_ISSUER=GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5

# Dynamic.xyz
NEXT_PUBLIC_DYNAMIC_ENV_ID=

# Upstash Redis
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# x402
X402_FACILITATOR_URL=https://x402.org/facilitator
```

### Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Publishing an Asset

1. Connect your wallet 
2. Navigate to `/publish`
3. Upload your asset file or paste an API endpoint URL
4. Set metadata: title, description, category, and ADC tags
5. Set price in USDC per access call
6. Submit — asset is indexed and live immediately

Publishers receive USDC directly to their connected Stellar wallet on every access event, settled via Stellar Horizon with ~5s finality.

---

## Accessing an Asset (Agent Flow)

Sella assets are accessed via standard HTTP. When a request hits a paid asset endpoint without a valid payment header, the server returns:

```
HTTP 402 Payment Required
X-Payment-Required: {"amount":"0.10","currency":"USDC","network":"stellar","address":"G..."}
```

The agent signs a Stellar payment transaction, attaches the signed envelope as a header, and retries. The facilitator validates the payment and the asset streams through.

**Example with fetch:**

```javascript
import { wrapFetchWithPayment } from "@x402/fetch";

const fetch402 = wrapFetchWithPayment(fetch, wallet);

const response = await fetch402("https://sella.vercel.app/api/asset/dataset-slug");
const data = await response.json();
```


---

## Roadmap

| Phase | What | Status |
|---|---|---|
| 01 | Data marketplace with ADC layer | In flight |
| 02 | Evaluation APIs + public benchmark | Up next |
| 03 | Fine-tuning cloud — data + compute + wrapper API | Horizon |
| 04 | Credentialled distributed inference network | Horizon |
| 05 | MARL teacher-student policy distillation marketplace | Horizon |

The full technical and KPI breakdown is in [`ROADMAP.md`](./ROADMAP.md).

---

## Contributing

Sella is in active development. Contributions are welcome across the stack.

```bash
# Create a feature branch
git checkout -b feat/your-feature-name

# Make changes, then open a PR against main
# All PRs require at least one review before merge
```

For larger changes, open an issue first to align on scope. The issue tracker is the canonical place for bug reports, feature requests, and architecture discussions.

**Areas where contributions have high impact right now:**
- Publisher SDK (Python and TypeScript wrappers for the x402 access flow)
- Evaluation API — automated quality scoring for submitted datasets
- Agent client libraries — making the 402 flow zero-config for common agent frameworks

---

## Security

If you discover a security vulnerability, do not open a public issue. Email `raseshh1827@gmail.com` with a description and reproduction steps. We aim to respond within 48 hours.

---

## License

MIT — see [`LICENSE`](./LICENSE) for details.

---

<p align="center">
  <img src="./sellalogo.png" alt="Sella" width="36" /><br/>
  <sub>Built on Stellar · x402 Protocol · SCF Build Award Candidate</sub>
</p>
