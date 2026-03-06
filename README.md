# SFXPitch

SFXPitch is a protected presentation and planning console for the HLDA pitch.

The repository is split hard by responsibility:

- `frontend/`: React + Vite presentation UI
- `backend/`: Spring Boot auth gateway and protected content API
- `backend/content-source/`: source-of-truth planning content, exported into backend resources for runtime delivery
- `scripts/`: deployment and host nginx helpers

## Auth Model

- The frontend does not ship the protected planning dataset in its bundle.
- Users authenticate against the backend through a session-cookie gateway.
- The backend serves the planning payload only from authenticated API routes.
- User records live in `backend/config/users.json`.

## Local Development

1. Export the protected presentation payload:

```bash
node backend/scripts/export-presentation-content.mjs
```

2. Create a user:

```bash
node backend/scripts/add-user.mjs --username alice --password strong-password --display-name "Alice" --role admin
```

3. Start the backend:

```bash
cd backend
mvn spring-boot:run
```

4. Start the frontend:

```bash
cd frontend
npm ci
npm run dev
```

The frontend proxies `/api` to `http://127.0.0.1:8080` during local development.

## Verification

Backend:

```bash
cd backend
mvn test
```

Frontend:

```bash
cd frontend
npm ci
npm run lint
npm run build
```

## Deployment

- GitHub Actions workflow: `.github/workflows/deploy.yml`
- Runtime topology:
  - frontend container on `127.0.0.1:3005`
  - backend container on `127.0.0.1:8084`
  - host nginx terminates TLS and proxies `sfxpitch.userinterfaces.shop`
- Host nginx writer: `scripts/configure-host-nginx.sh`
- First deploy requirement:
  - either keep a non-empty `/opt/sfxpitch/backend/config/users.json` on the server
  - or set GitHub secrets `SFXPITCH_BOOTSTRAP_USERNAME` and `SFXPITCH_BOOTSTRAP_PASSWORD`
  - optional GitHub vars: `SFXPITCH_BOOTSTRAP_DISPLAY_NAME`, `SFXPITCH_BOOTSTRAP_ROLE`
  - the workflow now fails loudly if the deployed user catalog has no enabled users

## User Management

Add or update a user:

```bash
node backend/scripts/add-user.mjs --username alice --password strong-password --display-name "Alice" --role admin
```

Write to a specific catalog file:

```bash
node backend/scripts/add-user.mjs --file backend/config/users.json --username alice --password strong-password
```
