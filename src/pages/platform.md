---
title: Platform
description: Sankasi Platform is a multi-tenant CRM and ERP platform for small businesses, written in Rust with PostgreSQL. In development.
---

# Sankasi Platform

<div className="sk-note">

**In development.** Sankasi Platform is not available for download yet.

</div>

Sankasi Platform is a multi-tenant **CRM and ERP platform for small businesses**, written in **Rust** with **PostgreSQL**. It is made to run on a laptop, shared with staff over the local network, or on a server.

It is a metadata-driven application platform — object engine, rules and formulas, flow automation, a security model, analytics and integration APIs — with business apps built on top: CRM, accounting, inventory, purchasing, HR/payroll and portals.

## Architecture at a glance

```text
Web UI (React + TypeScript, metadata-driven record pages)
API server (axum): REST routes, plus GraphQL, bulk, OData and CDC modules
Apps:    CRM · Sales · Commerce · Finance · HR · Portal
Engines: object/metadata · formula · flow · reports · AI
Core:    tenancy + Postgres RLS · auth · hash-chained audit
PostgreSQL 16 (tenant row-level security, SKIP LOCKED jobs)
```

## Questions

Write to [hello@sankasi.com](mailto:hello@sankasi.com).
