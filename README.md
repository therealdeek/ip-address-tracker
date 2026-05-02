<img width="1268" height="851" alt="Screenshot 2026-05-02 at 11 15 00" src="https://github.com/user-attachments/assets/59f16000-662b-472d-9a4a-6f826907c039" />
<img width="1265" height="905" alt="Screenshot 2026-05-02 at 11 15 16" src="https://github.com/user-attachments/assets/bb8f05f2-647e-41b9-8e50-0c50a6364ab9" />
<img width="1261" height="909" alt="Screenshot 2026-05-02 at 11 15 31" src="https://github.com/user-attachments/assets/1521bcef-f4b5-48b7-a248-87fa94583bdb" />
# IP Address Tracker

A responsive web application that tracks IP addresses and domains, displaying geolocation data and an interactive map. Built as part of the Per Scholas Software Engineering curriculum.

---

## Live Demo

[View Live Site](https://ip-address-tracker-chi-five.vercel.app)

---

## Features

- Detects and displays your own IP address on page load
- Search any IPv4, IPv6, or domain name
- Displays IP address, location, timezone, and ISP
- Interactive map that re-centers on every search
- Responsive design for mobile and desktop
- Error handling for invalid IPs or failed requests
- ISP data reflects hosting infrastructure and may differ from domain ownership (e.g. CDN providers)

---

## Tech Stack

- [React](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) — build tool and dev server
- [React Leaflet](https://react-leaflet.js.org/) — interactive map
- [IPify Geolocation API](https://geo.ipify.org/) — IP lookup data
- [OpenStreetMap](https://www.openstreetmap.org/) — map tiles (free, no API key)

---

## Getting Started

### Prerequisites

- Node.js v18 or higher
- An IPify API key — sign up free at [geo.ipify.org](https://geo.ipify.org/)

### Installation

1. Clone the repository

```bash
git clone https://github.com/therealdeeks/ip-address-tracker.git
cd ip-address-tracker
```

2. Install dependencies

```bash
npm install
```

3. Set up your environment variables

```bash
cp .env.example .env
```

Open `.env` and replace the placeholder with your real IPify API key:

> ⚠️ Never commit your `.env` file. It is listed in `.gitignore` and must stay local.

4. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
src/
├── components/
│   ├── Header.tsx       # Background image, title, and search bar
│   ├── SearchBar.tsx    # Controlled form input with submit handler
│   ├── InfoPanel.tsx    # Renders four InfoCards, handles loading/error states
│   ├── InfoCard.tsx     # Reusable card for a single data point
│   └── Map.tsx          # Leaflet map with marker and dynamic re-centering
├── hooks/
│   └── useIpLookup.ts   # Custom hook — API fetching, loading, error state
├── types/
│   └── ipData.ts        # TypeScript interfaces for the IPify API response
├── App.tsx
└── main.tsx
```

---

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_API_KEY` | Your IPify Geolocation API key |

See `.env.example` for the required format.

---

## Rubric Alignment

| Criterion | Implementation |
|-----------|---------------|
| Component Architecture | Five focused components, each with a single responsibility |
| State Management | `useState` in `useIpLookup` for data, loading, and error state |
| Side Effects & Data Fetching | `useEffect` triggers initial fetch on mount, `useCallback` stabilizes the reference |
| Core React Features | Controlled form in `SearchBar`, conditional rendering for loading/error/data |
| Code Reusability | `useIpLookup` custom hook, reusable `InfoCard` component |
| Responsive Design | Mobile-first CSS with `@media (min-width: 1024px)` breakpoint |
| Project Best Practices | TypeScript throughout, `.env` for secrets, conventional commits, deployed on Vercel |

---

## Deployment

This project is deployed on [Vercel](https://vercel.com/).

To deploy your own:

1. Push your repository to GitHub
2. Import the project at [vercel.com/new](https://vercel.com/new)
3. Add `VITE_API_KEY` as an environment variable in Vercel's project settings
4. Deploy

> ⚠️ Do not skip step 3 — without the environment variable set in Vercel, the API calls will fail in production.

---

## Known Limitations

- ISP results reflect IP infrastructure ownership, not domain ownership. Domains hosted on CDNs like Akamai or cloud providers like AWS may show the infrastructure provider rather than the brand name.
- Geolocation accuracy varies by ISP and region. Results are approximate and intended for general location context only.

---

## Phase 2 Roadmap

- Move API key server-side using Node/Express to eliminate browser exposure
- Add travel optimization features — budget filtering, route planning, and points of interest
- Implement session-based state management for traveler input
- Add light/dark theme toggle

---

## Acknowledgements

- Challenge by [Frontend Mentor](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0)
- Map tiles by [OpenStreetMap](https://www.openstreetmap.org/copyright)
