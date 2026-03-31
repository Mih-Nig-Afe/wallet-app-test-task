# Wallet App — Test Task

A mobile-first credit card wallet app built with **Next.js 16**, **TypeScript**, and **FontAwesome**, running entirely on **Docker**.

## Screenshots

| Transactions List | Transaction Detail |
|---|---|
| ![Transactions List](screenshots/transactions-list.png) | ![Transaction Detail](screenshots/transaction-detail.png) |

## Features & Functional Requirements

### Core Screens
- **TransactionsList** (`/`) — Card balance summary, payment status, daily points with season multiplier, and a scrollable list of 10 transactions
- **TransactionDetail** (`/transactions/[id]`) — Full transaction breakdown with amount, merchant, date, status, card info, and points earned

### Transaction Rendering Rules
- **Pending transactions** display an orange "Pending" badge inline with the merchant name
- **Authorized user** transactions show the authorized user's name in place of the description
- **Payment** amounts render in green to distinguish from charges
- **Date formatting**: "Today" / "Yesterday" / weekday name (within 7 days) / formatted date (e.g. "Mar 10") for older items

### Daily Points Formula
Points are calculated using a **season-based multiplier**:

| Season | Months | Multiplier |
|--------|--------|------------|
| Spring | Mar–May | 2× |
| Summer | Jun–Aug | 3× |
| Fall | Sep–Nov | 1.5× |
| Winter | Dec–Feb | 1× |

**Formula**: `dailyPoints = basePointsPerDollar × seasonMultiplier`

### Data
- **10 transactions** loaded from a JSON data source (`src/data/transactions.json`)
- **Card balance** derived from transaction amounts with a **$1,500 credit limit**
- Available credit = Credit limit − Current balance

## Tech Stack

- **Next.js 16** (App Router) with React 19
- **TypeScript** (strict mode)
- **FontAwesome** (SVG icons, SSR-safe)
- **Docker** (multi-stage build for production)
- **CSS** (no framework — vanilla CSS with custom properties)

## Getting Started

### Prerequisites
- Docker & Docker Compose installed

### Production
```bash
docker compose up app
```
App runs at **http://localhost:3000**

### Development (with hot reload)
```bash
docker compose --profile dev up dev
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx              # Root layout with viewport & FontAwesome config
│   ├── page.tsx                # TransactionsList screen
│   ├── globals.css             # All styles (mobile-first, CSS custom properties)
│   ├── not-found.tsx           # 404 page
│   └── transactions/[id]/
│       └── page.tsx            # TransactionDetail screen
├── data/
│   └── transactions.json      # 10 transactions (JSON data source)
├── lib/
│   ├── daily-points.ts         # Season detection & points multiplier logic
│   ├── fontawesome.ts          # FontAwesome SSR config
│   ├── format.ts               # Currency, date, and amount formatting
│   ├── icons.ts                # Category → icon/color mapping
│   └── transactions.ts         # Data loading & card balance calculation
└── types/
    └── index.ts                # TypeScript interfaces
```

## Best Practices

- **TypeScript strict mode** — Full type safety across all modules
- **Server-safe rendering** — FontAwesome CSS injected at build time, no FOUC
- **Semantic HTML** — Proper heading hierarchy, link elements for navigation
- **Accessibility** — Focus-visible outlines, proper contrast ratios, semantic markup
- **Mobile-first CSS** — `max-width: 430px` shell, `safe-area-inset` support, `100dvh`
- **Docker multi-stage build** — Minimal production image with `output: "standalone"`
- **Clean separation** — Data, logic, formatting, and UI in distinct modules
- **No external CSS framework** — Lightweight vanilla CSS with custom properties

