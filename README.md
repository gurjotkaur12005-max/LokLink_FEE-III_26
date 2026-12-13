# LokLink — React + Vite

A React-first version of the supplied LokLink website. The design system, colors, typography, glass cards, moving background shapes, orbit illustration, hover tilt, reveal animations, ticker, forms and page layouts are retained from the supplied version.

## Run in VS Code

1. Install Node.js (18 or newer).
2. Open this folder in VS Code.
3. Open Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local address printed by Vite (normally `http://localhost:5173`).

To create a production build, run `npm run build`. To preview it, run `npm run preview`. Run the included API service tests with `npm test`. Page components are loaded with `React.lazy` so Vite can split them into smaller route bundles.

## Pages

- **Home** — introduction, quick links, animated statistics and the three-step flow.
- **Explore** — locality search, population and service indicators, representatives and emergency contacts.
- **Report** — civic complaint form and a generated Tracking ID.
- **Track** — complaint progress and a signed-in user's complaint list.
- **Schemes** — search government schemes, expand eligibility/apply details and save schemes.
- **Sign in / Register** — create a LokLink ID and sign in.
- **Activity** — sign-in/sign-out session history for the account.

## Code structure

```text
src/
  components/   Shared layout and visual components
  context/      Login state, saved schemes and toast notifications
  data/         Locality, emergency-contact and scheme data
  hooks/        Reusable API, form and search hooks
  pages/        One React component per website page
  services/     API client, browser demo storage and API tests
  App.jsx       Page routing
  main.jsx      React entry point
  styles.css    Original LokLink visual theme and effects
```

## API behaviour

The pages call REST-style paths such as `/api/stats`, `/api/localities`, `/api/complaints`, `/api/auth/login`, `/api/auth/register` and `/api/activity` through `src/services/api.js`.

- With `VITE_API_URL` empty, the project uses a local demo service backed by browser `localStorage`, so the website works immediately without a server. Demo accounts and complaints are stored only in the current browser.
- To connect a real backend, set `VITE_API_URL` in a local `.env` file (see `.env.example`). Your backend must provide the same `/api/...` routes and return JSON. Restart Vite after changing `.env`.

**Important:** the built-in localStorage service is a front-end demonstration adapter, not a production database or secure authentication server. For a real deployment, use a backend with database persistence, server-side password hashing, input validation and authorization. Do not store real user passwords or personal data in the demo mode.

## Viva preparation

See [VIVA_GUIDE.md](./VIVA_GUIDE.md) for simple explanations of the React concepts, page flow, complaint tracking, authentication, testing and the difference between the local demo API and a real backend. Review and personally customise the code before evaluation; the attached evaluation notice expects students to understand and explain their own contribution.
