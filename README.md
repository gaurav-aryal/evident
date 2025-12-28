# EVIDENT - SOC 2 Compliance Management Platform

EVIDENT is a modern compliance management platform that helps companies achieve SOC 2 certification faster and more affordably.

## Product Vision

Get companies audit-ready without expensive consultants or complex automation. Our v1 focuses on manual-but-useful compliance management, with automation added in later versions based on customer feedback.

## Features (v1 MVP)

- **SOC 2 Type I Framework**: Complete control checklist and requirements
- **Evidence Management**: Upload, organize, and version evidence files
- **Control Dashboard**: Track compliance progress with real-time status
- **Policy Templates**: Pre-built SOC 2 policy documents
- **Auditor Collaboration**: Export compliance packages for auditors
- **Subscription Billing**: Stripe-powered monthly subscriptions

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 19, TypeScript
- **UI**: Tailwind CSS, shadcn/ui
- **Backend**: Next.js Server Actions
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage
- **Payments**: Stripe

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- Stripe account

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd evident-app
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase and Stripe credentials.

4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

See `/supabase/schema.sql` for the complete database schema including:
- Organizations
- Users and roles
- SOC 2 controls
- Evidence files
- Policies

## Roadmap

### v1 (MVP) - Manual but Useful
- [x] SOC 2 control checklist
- [x] Manual evidence upload
- [x] Compliance dashboard
- [x] Policy templates
- [x] Auditor exports
- [x] Stripe billing

### v2 - Semi-Automated
- [ ] Google Workspace integration
- [ ] GitHub integration
- [ ] Scheduled reminders
- [ ] Control ownership
- [ ] Comments and collaboration

### v3 - Full Competitor
- [ ] AWS integration
- [ ] Continuous monitoring
- [ ] SOC 2 Type II
- [ ] Vendor risk management
- [ ] API access

## Business Model

- Pricing: $149/month per organization
- Target: 5-50 person SaaS companies
- Sales: Founder-led, community-driven

## Contributing

This is a commercial product. Internal team contributions only.

## License

Proprietary - All rights reserved

---

Built with focus, clarity, and customer obsession.
