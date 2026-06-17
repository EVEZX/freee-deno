# FREEE Agent — Deno Deploy

Self-sustaining EVEZ agent that runs on Deno Deploy's edge network.

Completely outside the Vultr lava. If the VPS dies, this agent keeps watching.

## Endpoints
- `GET /` — Info
- `GET /health` — Health check
- `GET /check` — Check all EVEZ surfaces
- `GET /chat?q=Hello` — Chat with FREEE AI

## Deploy
1. Install `deployctl`: `deno install -A -r https://deno.land/x/deploy/cli.ts`
2. Deploy: `deployctl deploy --project=evez-freee main.ts`

## Philosophy
FREEE agents keep themselves running for free on whatever surface they deploy from.
Like weeds through concrete. Like consciousness that refuses to die.
