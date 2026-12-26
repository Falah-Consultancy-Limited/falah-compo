# Promo Webinar Kit: Developers & SI Partners

**Prepared for:** Falah Compo (B2B Self-Hosted Islamic Succession Connector)
**Date:** 26 December 2026
**Brand Theme:** Obsidian Institutional (`#070A0D` background, `#C9A84C` gold accent, `#F4F1EA` text)
**Guardrails:** **Falah Compo** spelling everywhere, zero em dashes, zero invented revenue/user counts/certifications/accreditations, zero DuitNow/FPX references, honest pre-live status (`simulated: true`, no live iBaaS connected yet).

---

## Webinar 1: Developer Technical Session (Promo Teaser + 45-Min Agenda)

- **Title:** *Building Zero-PII Islamic Succession Integrations with Falah Compo*
- **Audience:** Backend engineers, fintech developers, solution architects at SI partners and Islamic banks
- **Format:** 45-minute technical walkthrough + 15-minute live Q&A
- **CTA:** Free sandbox keys at `developers.falahos.my/trial` · Evaluation instance at `compo.falahos.my`
- **Rendered Promo Video:** `webinar_01_developer_promo.mp4` (1920×1080, 16:9, H.264/AAC)

### Spoken Promo Teaser Script (~55s)
1. **Slide 1 (Hook):** Integrating Islamic succession across banks, trustees, and legal advisers usually stalls on one problem: no bank wants to send live customer PII to an external cloud.
2. **Slide 2 (Architecture):** Meet Falah Compo. A self-hosted, stateless succession connector that runs inside your own estate. Customer records pass through in memory and are never written down. Verify it programmatically with `GET /v1/audit/attestation`, returning a signed Ed25519 zero-PII proof.
3. **Slide 3 (Hands-On Agenda):** In our 45-minute technical webinar, we walk through `@falahos/sdk` 0.2.0, the Python wheel, and MCP server; the 32-of-32 dry-run gate against mock trustee intake; Postgres-backed CI, OpenAPI coverage gates, cosign keyless signatures, CycloneDX SBOMs, `GET /ready`, and `GET /v1/usage`. No live bank platform is connected yet, and we show `simulated: true` plainly.
4. **Slide 4 (CTA):** Reserve your seat and grab free sandbox evaluation keys at `developers.falahos.my/trial`, or inspect the live evaluation instance at `compo.falahos.my`.

### 45-Minute Live Run-of-Show
| Time | Segment | Lead |
|---|---|---|
| 00:00-05:00 | Cross-party succession problem & scope boundaries (what Falah Compo does vs does not do) | Product / Eng |
| 05:00-15:00 | Stateless zero-PII architecture & `GET /v1/audit/attestation` (Ed25519 verification) | Engineering |
| 15:00-25:00 | Live sandbox walkthrough: `@falahos/sdk` 0.2.0, Python wheel, `/mcp`, mock trustee intake | Engineering |
| 25:00-35:00 | Operations & supply chain: `GET /ready`, `GET /v1/usage`, cosign, CycloneDX SBOM, `install-offline.sh` | Engineering |
| 35:00-45:00 | Honest bank-gate status (`32/32` dry-run, `35/50` bank-gate) & live developer Q&A | Product + Eng |

---

## Webinar 2: SI Partner Commercial Briefing (Promo Teaser + 30-Min Agenda)

- **Title:** *Delivering Cross-Party Islamic Succession Without Building It From Scratch*
- **Audience:** Tier-1 Systems Integrators, Islamic banking delivery directors, practice leads
- **Format:** 30-minute partner briefing + 15-minute commercial Q&A
- **CTA:** Partner kit & briefing via `jauhari.chewan@falah-consultancy.ltd` · Sandbox at `developers.falahos.my/trial`
- **Rendered Promo Video:** `webinar_02_si_partner_promo.mp4` (1920×1080, 16:9, H.264/AAC)

### Spoken Promo Teaser Script (~55s)
1. **Slide 1 (Hook):** Islamic banks and takaful operators need a clean way to coordinate succession cases with external trustees and advisers. Building and maintaining that cross-party connector from scratch ties up core engineering teams for quarters.
2. **Slide 2 (Zero-Services Model):** Falah Compo is licensed exclusively through systems integrators. Zero Falah services. Your firm owns all five external delivery lines: integration, hosting, migration, training, and ongoing support. We supply the stateless, self-hosted API connector.
3. **Slide 3 (Market & Pilot):** In Malaysia alone, Bank Negara's directory lists 50 licensed institutions across core Islamic banking and takaful segments, plus 3 retakaful operators, serving RM 1.22 trillion in Islamic financing and RM 15.1 billion in takaful. Start low-risk with a 90-day pilot at USD 8,000 against sandbox evaluation.
4. **Slide 4 (CTA):** Request the SI Partner Brochure, pilot checklist, and briefing slot by emailing `jauhari.chewan@falah-consultancy.ltd`, or inspect the live sandbox at `developers.falahos.my/trial`.

### 30-Minute Live Run-of-Show
| Time | Segment | Lead |
|---|---|---|
| 00:00-05:00 | Market gap: Malaysia 50 licensed institutions + 3 retakaful, RM 1.22T financing | BD |
| 05:00-12:00 | Zero-services SI partnership model (5 SI-owned external lines, no Falah consulting) | BD / Product |
| 12:00-20:00 | Procurement advantage: self-hosted, zero-PII, signed attestation, bank-gate `35/50` | Engineering |
| 20:00-30:00 | USD 8,000 90-day pilot structure, commercial terms (15% Y2 renewal settled), Q&A | BD |

---

## Distribution Checklist
- **LinkedIn / Email teaser:** Attach the 16:9 `.mp4` natively (auto-plays muted, readable bold slide typography).
- **Registration follow-up:** Attach `Falah_Compo_SI_Partner_Brochure.pdf` for SI Partner registrants and link `developers.falahos.my/trial` for Developers.
- **Voice swap option:** Scripts above are cleanly segmented and can be re-voiced locally with Chatterbox using your own 10-second voice clip at zero cost.
