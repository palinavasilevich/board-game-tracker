# Board Game Tracker

A web app for keeping track of your board game collection: add games from BoardGameGeek, rate them, log play sessions, and follow friends to see what's on their shelves.

## Features

- **Collection and wishlist.** Search BoardGameGeek, add a game as *Owned* or *Wishlist*, and give it a personal score from 0 to 10.
- **Play session tracking.** Log each play with its date, duration, notes, players, scores and winners, and see the history on the game's page.
- **Friends and following.** Search users, follow and unfollow them, see your followers, and open someone's public profile to browse their collection and the games you both own.
- **Discovery.** A carousel of BGG's current hot games, plus a catalog with search, genre, player count and play time filters, and sorting by name, rank or year.
- **Profile.** Change your name and email, upload an avatar (stored on Cloudinary), and change your password.
- **Auth.** Email and password sign-in with Auth.js (JWT sessions). Private pages are protected by a Next.js proxy, and you return to the page you came from after signing in.
- Light and dark themes, and loading skeletons for each private page.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Actions, Route Handlers), React 19, TypeScript |
| Data | PostgreSQL, Prisma 7 (`@prisma/adapter-pg`) |
| Auth | Auth.js / NextAuth v5 (Credentials provider), bcrypt |
| Client state | TanStack Query |
| Forms and validation | React Hook Form, Zod |
| UI | Tailwind CSS 4, shadcn/ui (Radix UI), Embla Carousel, Sonner, lucide-react |
| External services | BoardGameGeek XML API 2, Cloudinary |

## Project structure

The `src/` folder is organised by feature, loosely following Feature-Sliced Design:

```
src/
  app/          routes: (guest) login/signup, (private) my-games/friends/profile,
                (public) game/[gameId] and users/[id], plus api/ route handlers
  entities/     domain models and UI for a single game (card, status select)
  features/     user-facing features: browse-games, my-games, play-sessions,
                most-popular-games, game-detail, friends
  shared/       BGG API client, route constants, helpers, shared types
  components/   layout, auth forms and shadcn/ui components
  lib/          Prisma client (generated into lib/generated), Cloudinary
prisma/
  schema/       one .prisma file per model
  migrations/
  seed.ts
proxy.ts        protects /my-games, /friends and /profile
auth.ts         Auth.js setup (auth.config.ts holds the edge-safe part)
```

Games are fetched from BGG on demand and saved to the local database the first time a user adds one to their collection.

## Getting started

### Prerequisites

- Node.js 20+
- PostgreSQL (or Docker, to run it from `docker-compose.yml`)
- A BoardGameGeek API token and a Cloudinary account

### 1. Install dependencies

```bash
npm install
```

### 2. Set environment variables

Create a `.env` file in the project root:

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/board_games"

# Used by docker-compose.yml to create the database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=board_games

# Auth.js: generate with `npx auth secret` or `openssl rand -base64 32`
NEXTAUTH_SECRET=

# BoardGameGeek XML API
BGG_API_TOKEN=

# Cloudinary (avatar uploads)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### 3. Start the database and apply migrations

```bash
docker compose up -d
npx prisma migrate deploy
```

### 4. Seed sample data (optional)

The seed adds genres, a few games and a demo user, `admin@gmail.com` with the password `123456`.

```bash
npx tsx prisma/seed.ts
```

(`npx prisma db seed` also works if you have [Bun](https://bun.sh) installed.)

### 5. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npx prisma migrate dev` | Create and apply a migration after changing the schema |
| `npx prisma generate` | Regenerate the Prisma client into `src/lib/generated/prisma` |
