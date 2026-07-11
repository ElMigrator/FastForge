# Fastforge

Fast-prototyping consultancy marketing website. Built to demonstrate what we do: validate ideas in weeks, not months.

## Tech Stack

- **Backend:** Python 3.12 + FastAPI, served with uvicorn
- **Frontend:** React + Vite + TypeScript + Tailwind CSS v4
- **Production web server:** nginx (serves the static build, proxies `/api` to the backend)
- **Database:** PostgreSQL 16
- **Orchestration:** Podman Compose / Docker Compose

## Project Structure

```
FastForge/
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── main.py           # FastAPI application
│       ├── database.py        # Database configuration
│       ├── models.py          # SQLAlchemy models
│       └── routers/
│           └── contact.py     # Contact form endpoint
├── frontend/
│   ├── Dockerfile             # Production build (nginx)
│   ├── Dockerfile.dev         # Development server (Vite)
│   ├── nginx.conf             # Static serving + /api proxy + SPA fallback
│   ├── package.json
│   └── src/
│       ├── App.tsx            # Main React component
│       └── index.css          # Tailwind CSS
├── compose.yml                # Production-like build
├── compose.dev.yml            # Development with hot reload
├── .env                       # Local environment variables (not committed)
└── .env.example               # Environment variable template
```

## Local Development Setup

### Prerequisites

- [Podman](https://podman.io/) or [Docker](https://www.docker.com/) installed
- Podman Compose or Docker Compose

### 1. Clone and Configure

```bash
# Copy environment template
cp .env.example .env

# Edit .env if needed (defaults work for local development)
```

### 2. Run with Development Hot Reload

For active development with hot reload:

```bash
podman compose -f compose.dev.yml up --build
```

Or with Docker:

```bash
docker compose -f compose.dev.yml up --build
```

The frontend will be available at http://localhost:5173 with hot module replacement.
Backend API documentation is at http://localhost:8000/docs.

### 3. Run Production-Like Build

To test the production build locally:

```bash
podman compose up --build
```

nginx serves the built frontend on `${FRONTEND_PORT}` (5173 by default, mapped to port 3000 inside the
container) and proxies `/api/*` to the backend, so the app is same-origin in production and needs no CORS.
The backend remains directly reachable on port 8000.

### 4. Stop Services

```bash
podman compose -f compose.dev.yml down
```

Add `-v` to remove volumes (database data):

```bash
podman compose -f compose.dev.yml down -v
```

## Architecture

### Container Network

All services run on an internal bridge network `fastforge-net`:

- **db** - PostgreSQL 16, internal only (not exposed to host)
- **backend** - FastAPI app, exposed on port 8000
- **frontend** - React app on `${FRONTEND_PORT}` (5173): Vite dev server in dev, nginx in prod

### Database

- Tables are auto-created on backend startup via SQLAlchemy
- Contact form submissions stored in `contact_submissions` table
- For production, migrate to Alembic for proper schema migrations

### API Endpoints

- `GET /api/health` - Health check (used by compose healthcheck)
- `POST /api/contact` - Submit contact form
  - Body: `name`, `email`, `company` (optional), `message`
  - Returns: Created record with ID

## Production Deployment (Railway)

### Prerequisites

1. Install [Railway CLI](https://docs.railway.app/guides/cli)
2. Authenticate: `railway login`

### Deploy Steps

1. **Create a new Railway project:**

```bash
railway init
```

2. **Add PostgreSQL:**

```bash
railway add --database postgres
```

3. **Set environment variables in Railway dashboard:**

- `CORS_ORIGIN` - Your frontend URL (e.g., https://your-app.railway.app)
- `DATABASE_URL` - Auto-set by Railway Postgres
- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` - Auto-set by Railway

4. **Deploy backend:**

```bash
cd backend
railway up
```

5. **Deploy frontend separately** (or use a monorepo build):

Create a `railway.toml` to define multiple services, or deploy frontend to a separate service (e.g., Vercel, Netlify).

For frontend on Railway, ensure the production API URL is configured and CORS is updated.

### Alternative: Multi-service Railway

Use Railway's multi-service support to deploy both backend and frontend in one project. Create a `railway.toml`:

```toml
[build]
builder = "dockerfile"

[[services]]
name = "backend"
build.dockerfile = "backend/Dockerfile"

[[services]]
name = "frontend"
build.dockerfile = "frontend/Dockerfile"
```

## Environment Variables

See `.env.example` for all required variables.

### Local Development Defaults

- `POSTGRES_USER=fastforge`
- `POSTGRES_PASSWORD=dev_password_change_in_prod`
- `POSTGRES_DB=fastforge`
- `BACKEND_PORT=8000`
- `FRONTEND_PORT=5173`
- `CORS_ORIGIN=http://localhost:5173`

### Production

Update all passwords, set proper CORS origin, and ensure DATABASE_URL points to your production database.

## Development Workflow

### Frontend

Source code in `frontend/src/` is mounted as a volume in dev mode, enabling hot reload.

- Edit `App.tsx` and save to see changes instantly
- Tailwind classes are processed automatically (Tailwind v4 via the `@tailwindcss/vite` plugin;
  there is no `tailwind.config.js` or `postcss.config.js` — v4 is CSS-first, configured from `src/index.css`)
- The Vite proxy forwards `/api/*` to `http://backend:8000` — the compose **service name**, not
  `localhost`, which inside the frontend container would resolve to the frontend itself

Note: `vite.config.ts` is not volume-mounted (only `src/` and `public/` are), so changes to it
require `docker compose -f compose.dev.yml up -d --build frontend`.

If you run Vite directly on the host instead of in a container, point the proxy at localhost:

```bash
VITE_PROXY_TARGET=http://localhost:8000 npm run dev
```

### Backend

Changes require container rebuild:

```bash
podman compose -f compose.dev.yml up --build backend
```

For faster iteration, consider running backend outside Docker:

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
export DATABASE_URL="postgresql://fastforge:dev_password_change_in_prod@localhost:5432/fastforge"
uvicorn app.main:app --reload --port 8000
```

(You'll still need the DB container running.)

## Features

### Marketing Site

- Hero section with clear value proposition
- Problem/solution comparison
- 3-step process explanation
- Working contact form with real backend integration
- Modern dark-mode design

### Contact Form

- Client-side validation (required fields, email format)
- Real-time status feedback (loading, success, error)
- Submissions stored in PostgreSQL
- No fake data or placeholder functionality

## SELinux Compatibility

Volume mounts use `:Z` flags for SELinux compatibility (Fedora, RHEL-based systems). These flags are harmless no-ops on non-SELinux systems.

## Troubleshooting

### Build fails with `image "...": already exists`

Compose builds services in parallel, and Docker's containerd image store can race when two
builds export at once. It is not a code error. Build the services one at a time:

```bash
docker compose build backend
docker compose build frontend
docker compose up -d
```

### Backend container restarts on startup

Check `docker compose logs backend`. An `ImportError` here usually means a dependency is missing
from `backend/requirements.txt`. Note that `EmailStr` in `routers/contact.py` requires the
`pydantic[email]` extra, not plain `pydantic`.

## Next Steps for Production

- [ ] Add Alembic for database migrations
- [ ] Implement proper logging and monitoring
- [ ] Add rate limiting to contact endpoint
- [ ] Set up email notifications for contact submissions
- [ ] Add analytics (privacy-respecting)
- [ ] Configure CDN for static assets
- [ ] Add end-to-end tests
- [ ] Set up CI/CD pipeline

## License

Proprietary - Fastforge 2026
