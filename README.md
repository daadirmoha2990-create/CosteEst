# CosteEst — Construction Cost Estimation Platform

Professional construction cost estimation software for the Somali market. Calculate full house costs from excavation (qodista) to completion (dhammaadka dhismaha).

## Features

### Construction Phases (Weeks 3–12)
| Week | Phase | Formula Source |
|------|-------|----------------|
| 3 | Foundation (Aasaaska) | ACI 318, RSMeans |
| 4 | Columns (Tiirarka) | ACI 318 |
| 5 | Beams & Slab | ACI 318 |
| 6 | Walls (Darbiyada) | CMU masonry standard |
| 7 | Roof (Saqaafka) | Standard roofing |
| 8 | Plaster (Daboolka) | IS 1661 |
| 9 | Electrical | NEC estimating |
| 10 | Painting | Manufacturer specs |
| 11 | Flooring | Standard practice |
| 12 | Finishing | Industry allowance |

### AI Features
- **Risk Analysis** — Budget, Weather, Material, Delay, Cash Flow
- **Price Prediction** — Cement, Steel, Blocks, Paint, Timber

### Reports & Export
- Estimate Report, BOQ, Material Schedule, Labour Schedule
- Cash Flow, Project Summary
- Professional PDF, Excel, CSV, Print

### Enterprise Features
- Multi-company support (logo, tax, currency, prices per company)
- Admin panel (projects, users, materials, labour, equipment)
- Dark/Light mode
- Mobile responsive (Desktop, Tablet, Mobile)
- Global search
- Notifications (Email, SMS, WhatsApp)
- Languages: **Somali**, **English**, **Arabic**

## Tech Stack

- **Next.js 15** — App Router, React 19
- **TypeScript** — Type-safe formula engine
- **Tailwind CSS** — Enterprise UI (Procore/Buildxact style)
- **Prisma + SQLite** — Multi-company database
- **next-intl** — i18n (so, en, ar)
- **next-themes** — Dark mode
- **jsPDF / xlsx** — Professional exports

## Getting Started

### Prerequisites
Install [Node.js 20+](https://nodejs.org/) (LTS recommended).

### Install & Run

```bash
cd "c:\Users\hp\cursor coste est"
npm install
npx prisma generate
npx prisma db push
npm run dev
```

Open [http://localhost:3000/so](http://localhost:3000/so) (Somali default).

### Language Routes
- `/so` — Soomaali
- `/en` — English
- `/ar` — العربية

## Formula Engine

All calculations live in `src/lib/formulas/` with documented sources:

```
src/lib/formulas/
├── index.ts              # Core engineering formulas
└── project-estimator.ts  # Full project aggregation
```

Each formula includes:
- Description (Sharaxaad)
- Source reference (ACI, IS, BS, RSMeans, etc.)
- Unit and quantity output

## Project Structure

```
src/
├── app/[locale]/         # Localized pages
│   ├── page.tsx          # Dashboard
│   ├── projects/         # Full estimate calculator
│   ├── reports/          # BOQ, schedules, cash flow
│   ├── ai/               # Risk & price prediction
│   ├── admin/            # Multi-company admin
│   └── settings/         # Theme, notifications
├── components/           # UI components
├── lib/
│   ├── formulas/         # Engineering calculations
│   ├── ai/               # Risk & prediction logic
│   ├── reports/          # Report builders
│   └── export/           # PDF & Excel generation
├── messages/             # so.json, en.json, ar.json
└── types/                # TypeScript definitions
```

## License

Private — CosteEst Construction Estimation Platform
