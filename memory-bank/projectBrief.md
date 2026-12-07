# SBS Globals — Project Brief & Architecture Record

## Core Mandate
- Redesign and modernize `https://www.sbsglobals.com` as a completely independent corporate consultancy platform — **zero shared branding, contacts, offices, or external brand references**.
- Preserve corporate blue-slate compliance heritage while using a distinct visual architecture: **Swiss Architectural Editorial Dossier** (`#F7F6F2` warm stone canvas, `#0F1B2B` midnight ink, `#1B4965` corporate cobalt, `#0E7490` engineering teal, self-hosted `Newsreader` + `Plus Jakarta Sans` + `JetBrains Mono`).
- Prominently showcase **SBS Globals' independent consultancy services** for:
  1. **International Accord & Pakistan Accord** (`https://internationalaccord.org/`) — Fire, Electrical, Structural, Boiler engineering readiness, CAP remediation, Safety Committee 8-module training prep, All Employee Meetings, and Worker Complaints Mechanism readiness.
  2. **ASSURE International** (`https://www.assure-int.com/`) — Human Rights Due Diligence (HRDD), Sustainability & GRI ESG Solutions, Fire/Electrical/Building Safety (FEBS), Training & Remediation, and Ethical Product Development & Sourcing / APSCA CSCA audit readiness.

## Tech Stack Decision
- **Next.js 16 (App Router, Static Export `output: 'export'`) + TypeScript 5 Strict + Tailwind CSS v4 + Lucide React + Native cPanel PHP 8 (`public/api/contact.php`) + Hardened Apache `.htaccess`**.
- Selected specifically for maximum reliability, speed, and zero-downtime compatibility on cPanel shared hosting (`51.161.209.19`), while guaranteeing full SSR/SSG HTML for SEO and zero client-side mobile rendering locks.
