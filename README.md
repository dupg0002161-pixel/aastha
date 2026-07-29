# Aastha — Clinical Psychology Landing Page

A static, no-build landing page (HTML/CSS/JS only). Designed as a "pinboard"
scrapbook aesthetic — polaroids, sticky notes, washi tape — aimed at a
Pinterest-savvy audience, for a clinical psychologist's practice.

## Files
- `index.html` — page structure & copy
- `style.css` — design tokens, corkboard hero, cards, torn-paper dividers
- `script.js` — nav behavior, scroll reveal, mood check-in tool, draggable
  testimonial strip, booking-form validation

## Before going live — please do these 3 things

1. **Photo**: swap `.pin__photo-placeholder` in `index.html` for a real
   `<img>` of Aastha (keep the `.pin__photo-inner` wrapper for the frame).
2. **Booking form**: `script.js` currently only *validates* the form and
   shows a success message — it does not send anything anywhere. Wire the
   `<form id="bookingForm">` in `index.html` to a real endpoint, e.g.:
   - [Formspree](https://formspree.io) — add `action="https://formspree.io/f/yourID"`
     and `method="POST"` to the `<form>` tag, remove the `e.preventDefault()`
     block in `script.js`, or
   - a Calendly embed/link for actual scheduling instead of a contact form.
3. **Crisis line footer note**: currently generic ("contact a local
   emergency service or crisis helpline"). Consider naming a specific
   local helpline for your country/region.

## Deploy to Vercel

**Option A — Vercel CLI (fastest)**
```bash
npm i -g vercel     # if not already installed
cd aastha-landing
vercel               # follow prompts, choose "no build step" / static
vercel --prod         # promote to production URL
```

**Option B — GitHub + Vercel dashboard**
```bash
cd aastha-landing
git init
git add .
git commit -m "Initial commit — Aastha landing page"
git branch -M main
git remote add origin <your-empty-github-repo-url>
git push -u origin main
```
Then in [vercel.com/new](https://vercel.com/new): import the repo,
Framework preset → **Other** (static site), leave build command empty,
output directory → `.` — click Deploy.

**Option C — drag and drop**
Go to [vercel.com/new](https://vercel.com/new) → "Deploy" tab → drag the
whole `aastha-landing` folder in. No CLI or git needed.

No environment variables, database, or build step are required — it's
pure static HTML/CSS/JS.
