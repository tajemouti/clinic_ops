<div align="center">
  <img src="public/brand/ajrass-logo-3d.svg" alt="Ajrass Brand Logo" width="120" />
  <h1>ClinicOps</h1>
  <p><strong>B2B Multi-Clinic Operations &amp; Reception Desk Platform &bull; Next.js App Router + TypeScript + Tailwind CSS + Recharts</strong></p>
</div>

---

## Overview

**ClinicOps** is the B2B clinical operations, revenue analytics, and multi-clinic reception desk portal built on top of the shared **Health Clinic** Ruby on Rails 7.2 + PostgreSQL API. Designed with the **Precision Alabaster & Operations Indigo** visual identity (plus **Command Center Obsidian** dark mode) and full trilingual **`EN` / `FR` / `عربي` (`RTL`)** support, it enables clinic managers to monitor live network revenue, manage cross-clinic appointment queues, control doctor lifecycles, and onboard external partner clinic applications in real time.

## Multi-Clinic Architecture

```mermaid
flowchart LR
  HC["Health Clinic (Patient React/Redux App)"] -->|REST + JWT| API["Rails 7.2 Multi-Clinic API (/api/v1)"]
  CO["ClinicOps (B2B Next.js + TS Ops Desk)"] -->|REST + JWT + X-Clinic-Slug| API
  EXT["External Partner Clinic Apps"] -->|X-Clinic-Slug + api_token| API
  API --> DB[(Shared PostgreSQL Database)]
```

## Key Features

- **Multi-Clinic Network Switcher:** Filter KPIs, charts, reception queues, doctors, and reviews across **All Network Clinics**, **Health Clinic**, **Atlas Care Clinic**, **Medina Heart Center**, or any newly registered clinic tenant.
- **Executive Analytics & Revenue Dashboard (`/`):** Live estimated revenue, status counts, active specialists, average rating, Recharts specialty revenue bar chart, status donut chart, multi-clinic comparison chart, and manual **Sync Now** trigger.
- **Live Reception Desk & Queue (`/queue`):** Searchable/filterable cross-clinic appointment table with 1-click **Confirm / Complete / Cancel**, inline **Reschedule Modal** (live slot lookup), and `.ics` calendar export.
- **Doctor Roster & Lifecycle (`/doctors`):** Active vs. Archived tabs, 1-click Archive/Restore, and Add/Edit Doctor modal with clinic assignment and client-side compressed file upload + image URL support.
- **Connected Clinics & Interoperability Hub (`/clinics`):** Register new external clinic tenants (auto-generating unique `slug` & `api_token`), toggle active state, and copy ready-to-use `X-Clinic-Slug` integration snippets.
- **Patient Reviews Quality Monitor (`/reviews`):** Cross-clinic patient feedback feed with rating filter.
- **1-Click Demo Admin Login (`/login`):** Instant JWT authentication as `clinic_admin` (`POST /api/v1/admin_demo_login`).
- **Trilingual (`EN` / `FR` / `AR` RTL), Wake-Up Loader & PWA:** Direction-aware slide-over mobile drawer, Render cold-start banner, custom SVG favicon, manifest, and service worker.

## Getting Started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3001` (pointing to your local Rails API at `http://localhost:3000` or Render at `https://health-clinic-j0vu.onrender.com`).

## Quality Checks

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Author

- **Ajrass Tajemouti** — [Portfolio](https://ajrass.vercel.app) &bull; [GitHub](https://github.com/tajemouti)

## License

This project is MIT licensed.
