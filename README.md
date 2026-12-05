# Indonesia 2027 — Interactive Travel Atlas (Gemini Edition)

Michael's interactive travel planner and field companion for **Bali, Gili Trawangan, Gili Air & Kuta Lombok** (25 January – 12 February 2027, returning Cairns 13 February 2027).

## What's Inside

- **Interactive Archipelago Route Map**: Visual flight, fast-boat, and road route across Cairns, Denpasar, Ubud, Padang Bai, Gili Trawangan, Gili Meno, Gili Air, Bangsal, Kuta Lombok, and Lombok Airport.
- **19-Day Itinerary & Day Dossier Drawer**: Switch between Chapter Timeline and Calendar Grid, with live Open-Meteo weather forecasts, transport buffers, and editable personal day notes (saved locally in your browser).
- **Stays, Flights & Boat Desk**: All 4 confirmed stays, nearby bank ATMs, Jetstar + TransNusa flight cards, interactive 12 Feb connection timeline, and sortable 14-sailing Padang Bai → Gili T table.
- **Explore, Kuta Loops & Gili Meno Guide**: Stop-by-stop East & West Coast Lombok loops, Gili Meno 5-lounge comparison, and Top-10 Google/Apple Maps pins per base.
- **47-Venue Food & Street Eats Hub**: Real venue photos, IDR budget filters, NOHI breakfast menu prices, Ramadan street-food guide, and interactive shortlist.
- **IDR ↔ AUD Budget & Cash Planner**: Pre-loaded with booked stays, deposits, boat/driver allowances, and custom expense tracking.
- **Prep, Packing & Emergency SOS**: Pre-trip action tracker, visa/entry desk, packing checklist, and 1-tap emergency medical/consular contacts.
- **Bahasa Indonesia Audio Phrasebook**: Searchable phrases with instant Web Speech API (`id-ID`) pronunciation playback.

## Deploy to GitHub & Vercel

1. **Push to GitHub**:
   ```bash
   cd ~/Desktop/indonesia-2027-gemini
   git init
   git add .
   git commit -m "Initial commit: Indonesia 2027 Interactive Travel Atlas"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new), import your GitHub repository, and click **Deploy** (zero build step required — pure static HTML/CSS/JS).
   - Or deploy directly from terminal with `npx vercel --prod`.
