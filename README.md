# Mood2Music 🎵

**AI-powered Spotify playlist generator that understands your mood.**

Describe how you're feeling in natural language — Mood2Music uses GPT-4o to analyze the emotional nuance of your words, maps it to Spotify audio features (valence, energy, danceability, acousticness, tempo), and generates a personalized 20-track playlist saved directly to your Spotify account.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + Framer Motion |
| Auth | NextAuth.js + Spotify OAuth 2.0 |
| ML/AI | OpenAI GPT-4o-mini (mood → audio features) |
| Database | Prisma ORM + SQLite (local) / PostgreSQL (prod) |
| Music API | Spotify Web API (recommendations + playlist creation) |

## How It Works

```
"feeling nostalgic, rainy day with old photos"
         │
         ▼
   ┌─────────────┐
   │  GPT-4o-mini │ → { valence: 0.3, energy: 0.25, acousticness: 0.8,
   │  NLP Engine   │     danceability: 0.3, tempo: 85, genres: ["indie", "folk"] }
   └─────────────┘
         │
         ▼
   ┌──────────────────┐
   │  Spotify Web API  │ → /recommendations with target audio features
   │  Recommendations  │ → Creates playlist + adds 20 tracks
   └──────────────────┘
         │
         ▼
   Personalized playlist on your Spotify ✓
```

## Getting Started

### Prerequisites

- Node.js 18+
- A [Spotify Developer](https://developer.spotify.com/dashboard) app
- An [OpenAI API](https://platform.openai.com/api-keys) key

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/mood2music.git
cd mood2music
npm install
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Fill in your `.env`:

```env
SPOTIFY_CLIENT_ID=your_client_id
SPOTIFY_CLIENT_SECRET=your_client_secret
OPENAI_API_KEY=sk-...
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=run_openssl_rand_base64_32
DATABASE_URL="file:./dev.db"
```

**Spotify Setup:**
1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create an app
3. Add `http://localhost:3000/api/auth/callback/spotify` as a Redirect URI
4. Copy the Client ID and Client Secret

### 3. Set Up Database

```bash
npx prisma db push
```

### 4. Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Features

- **NLP Mood Analysis** — GPT-4o-mini extracts nuanced emotions from freeform text
- **Audio Feature Mapping** — Translates emotions to Spotify's valence, energy, danceability, acousticness, instrumentalness, and tempo
- **Smart Genre Selection** — AI picks optimal seed genres from Spotify's catalog
- **Playlist Creation** — 20-track playlists saved directly to your Spotify
- **30s Track Previews** — Listen to previews inline before opening Spotify
- **Mood History** — Track your emotional journey with persisted mood entries
- **Beautiful Dark UI** — Glassmorphism design with mood-reactive colors and animations

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/[...nextauth]/   # Spotify OAuth
│   │   ├── analyze-mood/          # OpenAI mood analysis
│   │   ├── generate-playlist/     # Spotify recommendations + playlist creation
│   │   └── history/               # Mood history CRUD
│   ├── dashboard/                 # Main app page
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Landing page
├── components/
│   ├── mood-input.tsx             # Text input with animated placeholders
│   ├── mood-visualization.tsx     # Audio feature bars + genre tags
│   ├── playlist-display.tsx       # Track list with album art + previews
│   ├── mood-history.tsx           # Past mood entries sidebar
│   └── navbar.tsx                 # Top navigation
├── lib/
│   ├── auth.ts                    # NextAuth config + token refresh
│   ├── openai.ts                  # GPT-4o-mini mood analysis
│   ├── spotify.ts                 # Spotify API client
│   └── prisma.ts                  # Database client
└── types/
    └── index.ts                   # TypeScript interfaces + NextAuth augmentation
```

## Deployment

### Vercel + Neon (Recommended)

1. Push to GitHub
2. Import in [Vercel](https://vercel.com)
3. Create a [Neon](https://neon.tech) PostgreSQL database
4. Update `DATABASE_URL` and change Prisma provider to `"postgresql"`
5. Set all environment variables in Vercel
6. Deploy

## License

MIT
