# خريج

Certificates, bootcamps and graduate development programs for fresh graduates in Saudi Arabia, organized by job.

Live site: https://freshgradsa.com

## How it is built

- **App:** React and Vite for the pages, Node.js and Express for the API
- **Containers:** one Docker image for the API and one for the site (Nginx), run together with Docker Compose
- **CI:** GitHub Actions runs the API tests, then builds and starts the containers on every push to `main` and every pull request
- **Server:** AWS EC2 with Ubuntu
- **Deployment:** the server checks GitHub every 2 minutes and deploys the newest commit on `main` that passed CI
- **HTTPS:** Caddy gets and renews the certificate

## Run it on your computer

You need Docker.

```
docker compose up --build
```

Then open http://localhost:8080.

To run the API tests:

```
cd api
npm ci
npm test
```

## Where things are

- `api/data.js`: all jobs, certificates and programs
- `web/src`: the pages and design
- `.github/workflows/ci.yml`: the CI steps
- `scripts/deploy.sh`: the deploy script that runs on the server
- `compose.https.yaml` and `Caddyfile`: HTTPS, used only on the server
