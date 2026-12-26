<p align="left"><img src="./brand/logos/falah-compo-180.png" alt="Falah Compo logo" width="96"></p>

# Falah Compo

**Falah Compo** is a self-hosted, stateless **Islamic Succession Connector** (API gateway and operator console) for Islamic financial institutions, trustees, advisers, and systems integrators.

> **Start a free developer trial:** [developers.falahos.my/trial](https://developers.falahos.my/trial)
> Request sandbox API keys and evaluate up to **25 accepted referrals per year** with zero customer PII stored.

---

## Why Falah Compo

Islamic succession cases move between banks, trustees, legal advisers, and families across separate systems. Falah Compo provides one standardised API to carry the case exchange:

- Referrals and linked identifiers
- Scoped party and asset snapshots
- Document versions and evidence receipts
- Status updates and acknowledgements
- Authority records carrying madhab, source, version, and timestamp

**What Falah Compo does NOT do:**
- Does not replace iBaaS or core banking
- Does not hold client funds or execute payments
- Does not issue Shariah or legal rulings
- Does not persist customer PII, balances, account numbers, or identity numbers (signed attestation: `GET /v1/audit/attestation`)

---

## Developer Quickstart

1. **Request free sandbox keys:** [developers.falahos.my/trial](https://developers.falahos.my/trial)
2. **Follow the first-hour guide:** [developers.falahos.my/guide](https://developers.falahos.my/guide)
3. **Install the SDK:**
   - **Node.js / TypeScript (ESM):** `npm install @falahos/sdk` (`0.2.0`)
   - **Python wheel:** [developers.falahos.my/sdk/falahos_sdk-0.2.0-py-none-any.whl](https://developers.falahos.my/sdk/falahos_sdk-0.2.0-py-none-any.whl)
4. **Check live evaluation instance health:**
   ```bash
   curl https://compo.falahos.my/health
   ```
5. **Inspect live status:** [compo.falahos.my/status.json](https://compo.falahos.my/status.json)

### Usage & Case Allowance

- **Developer rung:** **25 accepted referrals per year** (declined, returned, and withdrawn referrals do not count).
- **Rate limit:** 600 requests/minute on licensed keys (60 requests/minute on trial).
- **Usage endpoint:** `GET /v1/usage` (authenticated with your app key).

*Note: No live iBaaS platform is connected yet. Current demonstrations run on seeded demo organisations with clearly labelled mock toolkits.*

---

## Announcements & Press Releases

Full release archive: [`press-releases/`](./press-releases/)

- **26 Dec 2026 — Falah Compo & Nur Falah Launch Press Releases:** [GitHub copy](./press-releases/2026-12-26-falah-compo-and-nur-falah.md) · [Falah Compo on Iqra Times](https://iqra.falahos.my/falah-compo-self-hosted-islamic-succession-connector/) · [Nur Falah Beta on Iqra Times](https://iqra.falahos.my/nur-falah-public-beta-telegram-mini-app/)

## Related Products & Announcements

- **Falah Compo Press Release (26 Dec 2026):** [Self-Hosted Islamic Succession Connector](https://iqra.falahos.my/falah-compo-self-hosted-islamic-succession-connector/)
- **Nur Falah Public Beta (`1.0.0-beta.1`):** [nur.falahos.my](https://nur.falahos.my) · [Press Release](https://iqra.falahos.my/nur-falah-public-beta-telegram-mini-app/)
- **Executive AI Governance Training:** [course.falahos.my](https://course.falahos.my)
- **Developer Docs & Demos:** [developers.falahos.my](https://developers.falahos.my) · [demos.falahos.my](https://demos.falahos.my)
- **Legal:** [Privacy](https://falahos.my/privacy/) · [Terms](https://falahos.my/terms/)

---

## Contact

- **Developer support:** `support@falahos.my`
- **Partnerships & media:** `jauhari.chewan@falah-consultancy.ltd` / `jauhari@falahos.my`
- **Company:** Falah Consultancy Limited (UK Co. No. 16433902, 123 Pall Mall, St James's, London SW1Y 5EA) · [falah-consultancy.ltd](https://www.falah-consultancy.ltd)

*This public repository provides documentation, quickstart links, and release announcements only. The Falah Compo gateway source code is proprietary and licensed to systems integrators. © 2026 Falah Consultancy Limited. All rights reserved.*
