# EVENTOS

A full-stack event management and collaborative photo-sharing platform designed for weddings and special celebrations.

Developed by **Kevin Monroy**.

![Next.js](https://img.shields.io/badge/Next.js-black?style=flat-square&logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react)
![Supabase](https://img.shields.io/badge/Supabase-181818?style=flat-square&logo=supabase)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![CI](https://github.com/kevinmonroy1/EVENTOS/actions/workflows/ci.yml/badge.svg)
![Unit Tests](https://img.shields.io/badge/Unit_Tests-43-brightgreen?style=flat-square)

## Overview

EVENTOS provides a centralized platform for managing events, organizing guest participation, and collecting photographs through QR-based access.

The project demonstrates full-stack development, modular architecture, database design, authentication, input validation, automated testing, and continuous integration.

## Features

### Administration

- Event creation and configuration.
- Event activation and closure.
- Administrative authentication.
- Guest management and participation tracking.
- Event statistics and summaries.
- Photo album management.
- ZIP archive generation.
- Local QR code generation and download.
- Administrative incident monitoring.

### Guest Experience

- Responsive event landing pages.
- QR-based event access.
- Anonymous authentication flow.
- Guest name validation.
- Photo selection and previews.
- Upload limits and image validation.
- Participation progress tracking.
- Shared gallery interface.

External service integration and guest storage permissions
require further configuration and validation.

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Next.js, TypeScript |
| Styling | Tailwind CSS, shadcn/ui, Framer Motion |
| Backend | Next.js Server Actions and Route Handlers |
| Database | PostgreSQL and Supabase |
| Authentication | Supabase Auth |
| Storage | Supabase Storage |
| Backup | Google Drive API |
| Validation | Zod and business services |
| Testing | Node.js Test Runner |
| Code Quality | ESLint and TypeScript |
| CI | GitHub Actions |

## Architecture

The application separates presentation, business rules,
authentication, and data access into dedicated modules.

    app/
      (admin)/          Administrative routes
      (public)/         Guest-facing routes
      api/              API route handlers
      login/            Administrative authentication

    components/         Reusable interface components
    lib/                Infrastructure and configuration
    server/
      auth/             Authentication services
      repositories/     Database access
      services/         Business rules and validation
    types/              TypeScript models
    supabase/
      migrations/       Version-controlled SQL schema
    tests/
      unit/             Automated unit tests
    .github/
      workflows/        Continuous integration

## Database Design

The relational database is organized around three core entities:

- Events: configuration, availability and upload limits.
- Guests: identities, participation and upload progress.
- Photos: file metadata and storage references.

SQL migrations define primary keys, foreign keys,
constraints, indexes and Row Level Security policies.

## Security

The project includes:

- Server-side administrative authorization.
- Guest identity verification during photo registration.
- Row Level Security policies.
- Controlled public event queries.
- File type and size validation.
- Storage path validation.
- Server-generated storage URLs.
- Duplicate path detection within upload requests.
- Environment-based credential management.
- Automated dependency auditing.

## Getting Started

### Requirements

- Node.js 24
- npm
- Git

### Installation

    git clone https://github.com/kevinmonroy1/EVENTOS.git
    cd EVENTOS
    npm ci

Create a local environment file using .env.example
as a reference.

Start the development server:

    npm run dev

The local development address is http://localhost:3000.

Database-dependent features require an independently
configured Supabase environment.

## Environment Variables

| Variable | Purpose |
| --- | --- |
| NEXT_PUBLIC_APP_URL | Application base URL |
| NEXT_PUBLIC_SUPABASE_URL | Supabase project URL |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Supabase public client key |
| GOOGLE_OAUTH_CLIENT_ID | Google OAuth client ID |
| GOOGLE_OAUTH_CLIENT_SECRET | Google OAuth client secret |
| GOOGLE_OAUTH_REFRESH_TOKEN | Google OAuth refresh token |
| GOOGLE_DRIVE_FOLDER_ID | Backup destination |

Real credentials and private event data are not included
in this repository.

## Testing

The project includes 43 automated unit tests covering:

| Test Suite | Tests |
| --- | ---: |
| Photo validation | 17 |
| Storage validation | 12 |
| Guest validation | 14 |
| Total | 43 |

Run the quality checks:

    npm test
    npm run lint
    npm run typecheck
    npm run build
    npm audit

GitHub Actions automates dependency installation, security
auditing, linting, type checking, unit testing and
production build verification.

## Project Status

This repository is maintained as a software development
portfolio project.

The application has passed local unit tests, static analysis
and production compilation. External services have not been
validated in an integrated environment.

Known limitations:

- SQL migrations require database integration testing.
- Guest photo insertion, storage policies and shared gallery
  permissions require further implementation.
- Concurrent upload limits require transactional enforcement.
- Public storage privacy requires additional hardening.
- Google Drive integration requires external configuration.
- Deleted photographs cannot currently be restored.
- The screen verification module is not an isolated sandbox.

The project is not intended for production deployment
without addressing these limitations.

## Author

**Kevin Monroy**

GitHub: [kevinmonroy1](https://github.com/kevinmonroy1)
