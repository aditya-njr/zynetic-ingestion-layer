# High-Scale Energy Ingestion Engine

This backend service ingests telemetry from Smart Meters and EVs/Chargers, correlates streams, and provides analytics for Fleet Operators. Built with NestJS and PostgreSQL, it is designed for high-scale, write-heavy ingestion and fast analytics.

## Features

- Polymorphic ingestion endpoints for Meter and Vehicle streams
- Hot/cold data separation for operational and historical telemetry
- Efficient upsert for live data, append-only insert for history
- Analytical endpoint for 24-hour vehicle performance summary
- Dockerized service and database

## Architecture

- **NestJS**: API and ingestion logic
- **PostgreSQL**: Hot/cold tables for telemetry
- **Docker Compose**: Spins up service and DB

## Scaling

- Handles 14.4M records/day (10,000 devices x 2 streams x 720 heartbeats)
- Hot data upsert avoids full table scans for dashboard queries
- Historical data is append-only for audit and reporting

## Endpoints

- `POST /v1/ingest/meter` — Meter telemetry
- `POST /v1/ingest/vehicle` — Vehicle telemetry
- `GET /v1/analytics/performance/:vehicleId` — 24h summary

## Setup

1. `docker-compose up` to start service and DB
2. API available at `http://localhost:3000`

## Data Correlation

- Streams are matched by timestamp and device IDs
- Efficiency ratio calculated as DC/AC
- Alerts for low efficiency (<85%)
