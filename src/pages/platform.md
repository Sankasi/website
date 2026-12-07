---
title: Platform
description: Sankasi Platform is an open-source, multi-tenant CRM and ERP platform for small businesses, written in Rust with PostgreSQL. Track its honest feature coverage and run it yourself.
---

# Sankasi Platform

<div className="sk-note">

**Open source, in the open.** Sankasi Platform is developed in a public repository and every feature row is checked by a test gate. The numbers below are the honest, unrounded totals.

</div>

Sankasi Platform is an open-source, multi-tenant **CRM and ERP platform for small businesses**, written in **Rust** with **PostgreSQL**. It runs on a laptop (shared with staff over the LAN) or on a server with Docker, and aims, honestly and incrementally, at the feature scope of Salesforce (CRM) and SAP S/4HANA (ERP).

It is a metadata-driven application platform — object engine, rules and formulas, flow automation, a security model, analytics and integration APIs — with business apps built on top: CRM, accounting, inventory, purchasing, HR/payroll and portals.

## Coverage status

The project tracks every Salesforce and SAP product and feature area as one row in `docs/COVERAGE.md`. A row is marked **done** only when the code *and* named passing tests exist; a CI gate (`scripts/check-coverage.sh`) downgrades any done row whose tests are missing or failing.

The current honest totals from `scripts/coverage-report.sh`:

**356 rows — 61 done (17%) — 295 partial — 0 planned.**

Quote that line; it is the single source of truth for "how complete is Sankasi". Nothing is rounded up.

## Architecture at a glance

```text
Web UI (React + TypeScript, metadata-driven record pages)
API server (axum): REST + GraphQL + bulk + OData + CDC
Apps:    CRM · Sales · Commerce · Finance · HR · Portal
Engines: object/metadata · formula · flow · reports · AI
Core:    tenancy + Postgres RLS · auth · hash-chained audit
PostgreSQL 16 (tenant row-level security, SKIP LOCKED jobs)
```

## Quickstart

Prerequisites: Rust stable, Node.js 20+, Docker (for Postgres).

```bash
git clone https://github.com/Sankasi/sankasi-platform
cd sankasi-platform
docker compose -f docker-compose.dev.yml up -d   # Postgres for development
cargo run -p sankasi-db -- migrate               # schema migrations
cargo build --workspace
cargo test --workspace                           # unit + DB tests

# web UI
cd web && npm install && npm run dev
```

For a full server deployment, `docker compose up -d` brings up the server, web UI, Postgres 16, MinIO object storage and daily backups. See the repository's [getting-started guide](https://github.com/Sankasi/sankasi-platform/blob/main/docs/getting-started.md) for the details.

## Get involved

The repository is Apache-2.0 licensed and contributions are signed off under the Developer Certificate of Origin.

<div style={{display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap"}}>

<a className="button button--primary button--lg" href="https://github.com/Sankasi/sankasi-platform">Sankasi Platform on GitHub</a>

<a className="button button--secondary button--lg" href="https://github.com/Sankasi/sankasi-platform/blob/main/docs/getting-started.md">Quickstart guide</a>

</div>
