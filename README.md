# AURESTONE REALTY

**PROPERTY. ELEVATED.** — Ultra-luxury international real estate platform.

Next.js 15 · React 19 · TypeScript · Tailwind CSS · GSAP · Supabase · Vercel

## Setup

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

Secret keys (Supabase service role, email provider keys) must **never** be committed or prefixed `NEXT_PUBLIC_`.

## Search URL parameters (used by the homepage search, consumed by /properties)

`type` (buy|rent|lease|investment), `country`, `region`, `city`, `neighbourhood`, `category`, `min`, `max`, `currency`, `beds`, `baths`.
