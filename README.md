# HealthEazy Webinar Platform

Full-stack **Next.js 16 (App Router, TypeScript)** application with modular UI components, bilingual Tamil & English support, environment-driven module flags, and serverless API integrations.

## Project Structure

```text
HealthEazy-Webinar-DeepPurpleCoral/
├── package.json                  # Root forwarding scripts (dev, build, start, lint)
├── .gitignore                    # Ignores node_modules, .next, .env*, build artifacts
└── HealthEazy-Webinar-Webinar/
    ├── docs/                     # Project docs & handover guides
    │   ├── README.md
    │   ├── AGENTS.md
    │   ├── CLAUDE.md
    │   └── META_ADS_AGENCY_HANDOVER.md
    ├── public/                   # Static media (images, fonts, videos, logos, captions)
    ├── app/
    │   ├── api/                  # Serverless backend API routes (15 endpoints)
    │   ├── components/
    │   │   ├── masterclass/      # Main landing page (ordered: 01-hero, 02-quiz, 03-experts, shared, data, hooks)
    │   │   └── ...               # Shared components used by secondary routes
    │   ├── context/              # React contexts (LanguageContext)
    │   ├── hooks/                # Shared hooks (usePaidMode)
    │   ├── services/             # Content service
    │   ├── lib/
    │   │   ├── config/           # features.ts, experts.config.ts, masterclassContent.ts
    │   │   ├── server/           # googleSheets, l1GoogleSheets, ownchat, neodove, metaConversions, meetingSystem, calendar
    │   │   └── client/           # analytics, campaign, firebase
    │   ├── layout.tsx            # Root layout & metadata
    │   ├── page.tsx              # Main webinar landing page
    │   └── globals.css           # Theme tokens & base styles
    ├── .env.example              # Safe env template (no secrets)
    ├── .env / .env.local         # Local configuration (gitignored)
    ├── next.config.ts
    ├── tsconfig.json
    ├── Dockerfile
    └── vercel.json
```

## Quick Commands

```bash
npm run dev     # Start development server
npm run build   # Build production bundle
npm run start   # Start production server (use this for accurate Lighthouse scores)
npm run lint    # Run ESLint
```
