# IELTSAce — Free IELTS Writing Checker

A professional, fully responsive IELTS Writing Evaluation platform built with React, Vite, TypeScript, Tailwind CSS, Supabase, and Netlify Functions.

## 🚀 Quick Deploy to Netlify

### Option 1: One-Click Deploy
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/YOUR_USERNAME/ielts-checker)

### Option 2: Manual Deploy

1. **Fork/Clone this repository**
```bash
git clone https://github.com/YOUR_USERNAME/ielts-checker.git
cd ielts-checker
npm install
```

2. **Set up Supabase**
   - Create a free account at [supabase.com](https://supabase.com)
   - Create a new project
   - Go to **SQL Editor** and paste the contents of `supabase/migrations/001_initial_schema.sql`
   - Run the migration
   - Copy your **Project URL** and **Anon Key** from Settings → API

3. **Configure environment variables**
```bash
cp .env.example .env.local
```
Edit `.env.local`:
```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
VITE_APP_URL=https://your-site.netlify.app
```

4. **Deploy to Netlify**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Initialize and deploy
netlify init
netlify deploy --prod
```

5. **Set environment variables in Netlify**
   - Go to Site Settings → Environment Variables
   - Add all variables from `.env.example`

---

## 🏗️ Project Structure

```
ielts-checker/
├── netlify/
│   └── functions/
│       └── grammar-check.ts      # Serverless grammar proxy
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── ads/                  # Google AdSense components
│   │   ├── auth/                 # Login/Register
│   │   ├── blog/                 # Blog list + post
│   │   ├── dashboard/            # User dashboard
│   │   ├── essay/                # Essay checker + results
│   │   ├── home/                 # Hero, Features, FAQ, etc.
│   │   └── layout/               # Navbar, Footer
│   ├── hooks/
│   │   └── useAuth.tsx           # Auth context
│   ├── lib/
│   │   └── supabase.ts           # Supabase client
│   ├── pages/                    # Route page components
│   ├── styles/
│   │   └── globals.css           # Global styles + Tailwind
│   ├── types/                    # TypeScript types
│   ├── utils/
│   │   └── ieltsAnalysis.ts      # IELTS scoring engine
│   ├── App.tsx                   # Router
│   └── main.tsx                  # Entry point
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
├── .env.example
├── netlify.toml
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🔑 Features

| Feature | Technology | Cost |
|---------|-----------|------|
| Grammar Checking | LanguageTool Public API | Free |
| Authentication | Supabase Auth | Free |
| Database | Supabase PostgreSQL | Free (500MB) |
| Hosting | Netlify | Free |
| Functions | Netlify Functions | Free (125k/month) |
| Analytics | Google Analytics | Free |
| Monetization | Google AdSense | Revenue share |
| IELTS Scoring | Custom algorithm | Free |

---

## 💰 Monetization

### Google AdSense Setup
1. Apply at [google.com/adsense](https://google.com/adsense)
2. Get approved (can take 1-2 weeks)
3. Replace `ca-pub-XXXXXXXXXXXXXXXX` in `index.html` and `.env`
4. Replace ad slot IDs in `src/components/ads/AdComponents.tsx`

### Ad Placements
- **Homepage**: Top banner, mid-content, footer
- **Blog posts**: Header, sidebar, in-article
- **Dashboard**: Sidebar
- **Essay results**: Right sidebar

### Premium Plan
Stripe integration can be added for premium subscriptions. See `PREMIUM_SETUP.md`.

---

## 🎯 SEO Keywords Targeted

- IELTS Writing Checker
- IELTS Essay Evaluation  
- IELTS Grammar Checker
- IELTS Writing Practice
- IELTS Band Score Estimator
- IELTS Task 2 Checker
- Free IELTS Writing Feedback

---

## 📊 Google Analytics Setup

1. Go to [analytics.google.com](https://analytics.google.com)
2. Create a property → Get Measurement ID (G-XXXXXXXXXX)
3. Update `VITE_GA_MEASUREMENT_ID` in `.env` and `index.html`

---

## 🛠️ Development

```bash
npm install
npm run dev          # Start dev server on http://localhost:5173
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## 📝 License

MIT License. Free to use and modify.

---

## 🤝 Contributing

Pull requests welcome! See CONTRIBUTING.md for guidelines.
