## Udemy Clone setup

1. Create `.env.local` and set:

```
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=changeme
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

2. Install and run:

```
npm i
npm run dev
```

## Architecture (FSD)

- `src/app`: routes, API handlers, global providers
- `src/features`: feature slices with `model/`, `ui/`
- `src/shared`: `ui/` components, `api/` clients, `config/`

## Auth

NextAuth with Google + Credentials at `src/app/api/auth/[...nextauth]/route.ts` using options from `src/shared/config/auth.ts`. Login/Register pages are under `src/app/(auth)/`.

## Data fetching

React Query provider at `src/app/providers.tsx`. Example usage in `src/features/example` fetching `/api/example`.

## Axios

Shared instance at `src/shared/api/axios.ts` with 200 success passthrough and 404 throwing a friendly error.
