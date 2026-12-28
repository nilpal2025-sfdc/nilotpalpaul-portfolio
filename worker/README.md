# Ask Nilotpal Worker

This Worker powers the AI portfolio assistant embedded in the GitHub Pages portfolio.

## Runtime
- Cloudflare Workers
- Cloudflare Workers AI binding: `AI`
- Model: `@cf/google/gemma-4-26b-a4b-it`
- No database, vector store, or external API key is required for the first version.

## Routes
- `GET /health` — service health check.
- `POST /api/chat` — grounded career Q&A.

## Deployment
The GitHub Actions workflow at `.github/workflows/deploy-worker.yml` deploys this folder when it changes on `main`.

Repository secrets required:
- `CLOUDFLARE_ACCOUNT_ID`
- `CLOUDFLARE_API_TOKEN`

The token must have account-scoped permission to deploy Workers. Never commit it to this repository.

## Knowledge base
Edit `src/profile.js` to update the curated, verified career information. Keep metrics and customer deployment status explicitly qualified.
