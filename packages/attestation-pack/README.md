# Falah Compo Attestation & Audit Pack

Standalone zero-PII verification toolkit and synthetic **4-Mazhab** test fixtures for **Falah Compo** (self-hosted, stateless Islamic Succession Connector).

## Honest Status Boundaries
- **Evaluation instance:** `https://compo.falahos.my` (`simulated: true`)
- **Dry-run gate:** `32/32` complete against mock trustee intake
- **Bank-gate:** `35/50` complete (remaining 5 External lines are SI-partner owned)
- **Live banking:** **No live iBaaS platform is connected yet.**
- **Channel:** Production licences are sold **exclusively through SI partners** (`30%` partner margin; zero direct bank sales).

## What Is Included
- `verify-attestation.mjs` - Zero-dependency Node script that validates an attestation payload (offline JSON or live `GET /v1/audit/attestation`) and fails if disallowed PII-shaped keys appear.
- `fixtures/synthetic/attestation_sample.json` - Synthetic sample attestation bundle (zero real PII).
- `fixtures/synthetic/referral_4mazhab.json` - Synthetic Islamic succession referral fixtures across **Hanafi, Maliki, Shafi'i, and Hanbali**.

## Quickstart
```bash
# Offline check against the included synthetic sample
node verify-attestation.mjs ./fixtures/synthetic/attestation_sample.json

# Live check against your evaluation or self-hosted gateway
node verify-attestation.mjs https://compo.falahos.my/v1/audit/attestation
```

## Get Free Sandbox Keys
- Request 30-day free sandbox evaluation keys: https://developers.falahos.my/trial?utm_source=github&utm_medium=package&utm_campaign=attestation_pack
- SI Partner hub: https://developers.falahos.my/partners/ (`jauhari@falahos.my`)
