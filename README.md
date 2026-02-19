# Netflix Clone - Movie Streaming Application

A production-grade Netflix-style movie streaming application built with Next.js 15, TypeScript, and Tailwind CSS, integrated with OMDB API.

## Features

### Authentication
- ✅ Next.js 15 App Router
- ✅ TypeScript
- ✅ Tailwind CSS with dark theme
- ✅ React Hook Form for form handling
- ✅ Zod validation
- ✅ Context API for authentication
- ✅ LocalStorage for auth persistence
- ✅ Fully responsive design
- ✅ Accessible (ARIA labels, proper input labeling)
- ✅ Loading states and error handling
- ✅ Netflix-style UI/UX

### Movie Browsing
- ✅ OMDB API integration
- ✅ Search movies functionality
- ✅ Popular movies display
- ✅ Movie card components with hover effects
- ✅ Responsive movie grid layout
- ✅ Image optimization with Next.js Image component

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_OMDB_API_KEY=607c9fed
```

## Quick Start (Easiest Way)

### Option 1: Double-Click Launcher (Recommended)
1. **Double-click `START NETFLIX.bat`** in the project folder
2. The server will start automatically and open your browser to the Netflix dashboard
3. No need to open terminal or type commands!

### Option 2: Manual Start
```bash
npm run dev
```

Open [http://localhost:3000/login](http://localhost:3000/login) to view the login page.

### Option 3: HTML Launcher
- Double-click `Open Netflix.html` (only works if server is already running)
- Or use `START NETFLIX.bat` which handles everything automatically

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with AuthProvider
│   ├── page.tsx            # Root page (redirects)
│   ├── globals.css         # Global styles with Tailwind
│   ├── login/
│   │   └── page.tsx        # Login page component
│   └── browse/
│       └── page.tsx        # Browse movies page
├── components/
│   ├── MovieCard.tsx       # Movie card component
│   └── MovieGrid.tsx      # Movie grid layout component
├── context/
│   └── AuthContext.tsx     # Authentication context
├── services/
│   ├── authService.ts      # Authentication service
│   └── omdbService.ts      # OMDB API service
└── types/
    ├── user.ts             # User TypeScript types
    └── movie.ts            # Movie TypeScript types
```

## Authentication Flow

1. User enters email and password
2. Form validation using Zod schema
3. Credentials checked against localStorage
4. On success: user redirected to `/browse`
5. On failure: error message displayed

## OMDB API Integration

The application uses the OMDB API to fetch movie data:
- **Base URL**: `http://www.omdbapi.com`
- **API Key**: Configured in `.env.local`
- **Features**:
  - Search movies by title
  - Get movie details by IMDB ID
  - Display popular movies
  - Movie posters and metadata

## API Endpoints Used

- `GET /?apikey={key}&s={searchTerm}` - Search movies
- `GET /?apikey={key}&i={imdbId}` - Get movie details

## Notes

- Authentication uses localStorage (frontend only)
- Passwords are stored in plaintext (for demo purposes only)
- In production, implement proper backend authentication with hashed passwords
- OMDB API has rate limits (free tier: 1,000 requests/day)
- Movie images are loaded from OMDB API (external URLs)

## Build

```bash
npm run build
```

## Production

```bash
npm start
```

## Launcher Files

The project includes convenient launcher files:

- **`START NETFLIX.bat`** - Double-click this to start the server and open the browser automatically (Windows)
- **`start-netflix.bat`** - Alternative launcher script
- **`Open Netflix.html`** - HTML launcher (requires server to be running first)

**Recommended**: Use `START NETFLIX.bat` - it handles everything for you!
