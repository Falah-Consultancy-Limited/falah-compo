# Marketing Promo Materials Usage, Storage, and Publishing Playbook

Version 1.0 | Scope: **Public Promo Materials ONLY** | Effective: 26 December 2026
Owner: Marketing Team Lead | Zero paid channels | Zero external ad spend

> **Separation Rule:** This playbook covers public promotional, developer, SI partner, and consumer beta assets ONLY. Never place investor or due-diligence files inside these folders or link them from public posts.

---

## 1. Canonical Storage Map (Single Source of Truth)

### Canva Promo Root
**Folder:** `Falah OS - Promo Materials (Dec 2026)` (`FAHe1YBtroU`)

| Subfolder | Canva ID | Approved Assets | Purpose |
| :--- | :--- | :--- | :--- |
| `01 - Brochures & Leave-Behinds` | `FAHe1abVIj0` | `Falah_Compo_SI_Partner_Brochure.pdf` (Brochure A), `Falah_Product_Suite_Promo_Brochure.pdf` (Brochure B) | Direct SI partner packs, conference leave-behinds, LinkedIn DM attachments |
| `02 - Promo Webinars & Videos` | `FAHe1dIcYfM` | `webinar_01_developer_promo.mp4`, `webinar_02_si_partner_promo.mp4`, `promo_webinar_kit.md` | Async technical demos, partner pre-reads, short-form clips |
| `03 - Press & Social Assets` | `FAHe1dOqMlY` | Press releases (Falah Compo B2B & Nur Falah B2C beta), approved social visuals | Press outreach, LinkedIn/Threads graphics, community launch cards |

### Approved Brand Logo IDs (Canva)
* **Falah Compo** (Architectural Vault Link): `MAHezjGfyv0`
* **Nur Falah** (Sunrise Arch): `MAHezkbalb0`
* **Falah Consultancy Limited** (Ivory Reverse Seal): `MAHezle8Iao`

### Public Repositories, Editorial & Social Channels
| Layer | Location / Handle | Rule |
| :--- | :--- | :--- |
| **GitHub (Public)** | `Falah-Consultancy-Limited/falah-compo` | Public announcements, press releases, brand system, and approved logos |
| **Editorial / Blog** | `iqra.falahos.my` (Ghost) | Technical briefs, architecture notes, and market context published under author **`Falah Research Institute FRI team`** |
| **Social Distribution** | Buffer CLI -> LinkedIn (`wmjauhari`) & Threads (`wmj.ismail`) | Schedule organic posts only; zero boosted posts or paid promotion |

### Live Conversion Targets (One Primary URL per Audience)
| Audience | Primary Conversion Target | Notes |
| :--- | :--- | :--- |
| **Developers** | `developers.falahos.my/trial` & `compo.falahos.my` | Sandbox trial key, OpenAPI spec, `GET /health`, signed attestation |
| **SI Partners** | `jauhari.chewan@falah-consultancy.ltd` | Direct 25-minute technical walkthrough booking (named humans only) |
| **Consumers (B2C Beta)** | `nur.falahos.my` | Nur Falah Telegram mini app (`1.0.0-beta.1`), free beta tools |

---

## 2. Channel-by-Channel Deployment Plan

| Channel | Exact Copy Angle | Asset Attached / Linked | Format | Cadence | Primary CTA |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **LinkedIn (`wmjauhari` via Buffer CLI)** | Engineering truth over hype: stateless **Falah Compo** connector, zero PII stored, signed Ed25519 attestation, honest pre-live status (`simulated: true`) | `Falah_Compo_SI_Partner_Brochure.pdf` (PDF carousel / link), `webinar_01_developer_promo.mp4` | Text post + PDF or native video clip | 2 posts/week (Tue & Thu) | Developers: `developers.falahos.my/trial` / SIs: DM or email `jauhari.chewan@falah-consultancy.ltd` |
| **Threads (`wmj.ismail` via Buffer CLI)** | Short, direct product updates on **Nur Falah** beta (`1.0.0-beta.1`) and behind-the-scenes build notes on zero-PII architecture | Approved social visual from `FAHe1dOqMlY`, link to `nur.falahos.my` | Short 2 to 4 post thread | 2 threads/week (Mon & Wed) | Try free beta at `nur.falahos.my` and reply with one bug or UX friction point |
| **Developer Communities (GitHub, forums, technical chats)** | Show working specs, not claims: `/v1/succession`, runtime connectors (`POST /v1/connectors`), `@falahos/sdk` 0.2.0, Python wheel, MCP server (`/mcp`), `GET /v1/audit/attestation` | Link to `Falah-Consultancy-Limited/falah-compo`, `webinar_01_developer_promo.mp4` | Technical walkthrough note + reproducible curl snippet | 1 technical post/week | Inspect `compo.falahos.my/health` and request trial key at `developers.falahos.my/trial` |
| **SI Partner Cold Email / Direct DM (Named Humans Only)** | Self-hosted, channel-exclusive connector; zero Falah services (partner owns integration, hosting, migration, training, support); 50 licensed Malaysia institutions context (`16+1+2+15+16`) | `Falah_Compo_SI_Partner_Brochure.pdf` (Brochure A) + `webinar_02_si_partner_promo.mp4` | Concise 120-word email from `Wan Jauhari <jauhari@falahos.my>` or tailored LinkedIn DM | Up to 5 named contacts/week | Book a 25-minute technical walkthrough via `jauhari.chewan@falah-consultancy.ltd` |
| **Conferences & Events (Leave-Behinds)** | One clear overview for mixed institutional and family audiences: **Falah Compo** (B2B) and **Nur Falah** (B2C beta) cleanly separated | Printed `Falah_Product_Suite_Promo_Brochure.pdf` (Brochure B); Brochure A kept for SI booths | Printed A4 bifold + QR codes to `developers.falahos.my/trial` and `nur.falahos.my` | Per event | B2B: email `jauhari.chewan@falah-consultancy.ltd` / B2C: open `nur.falahos.my` |
| **Editorial / Blog (`iqra.falahos.my`)** | Long-form architecture essays, Open Finance / OFM v1.2.3 notes, and verified BNM market briefs | Author **`Falah Research Institute FRI team`**, embeds from `FAHe1dOqMlY` | 1 long-form article (no personal memoir voice) | 1 article every 2 weeks | Route readers to `developers.falahos.my/trial` or `nur.falahos.my` |

**Role-inbox ban:** Never email `info@`, `support@`, `sales@`, `enquiries@`, `contact@`, or any generic inbox. Every outbound email goes to a named human decision maker.

---

## 3. 4-Week Rolling Publishing Cadence (Zero Paid Ads)

### Week 1: Anchor Launch & Public Grounding
* **Mon:** Publish Press Release 1 (Falah Compo B2B) and Press Release 2 (Nur Falah B2C beta `1.0.0-beta.1`) to `Falah-Consultancy-Limited/falah-compo`. Post Threads kickoff (`wmj.ismail`) linking `nur.falahos.my`.
* **Tue:** LinkedIn (`wmjauhari`) Post 1: *"Why Falah Compo stores zero customer PII"* linking `compo.falahos.my` and `GET /v1/audit/attestation`.
* **Wed:** Send first wave of tailored SI Partner emails (3 Tier-1 targets: Microlink Solutions, Silverlake Group, Creative System Consultant) attaching `Falah_Compo_SI_Partner_Brochure.pdf` (Brochure A).
* **Thu:** LinkedIn (`wmjauhari`) Post 2: Share `webinar_01_developer_promo.mp4` highlighting `@falahos/sdk` 0.2.0, Python wheel, and `/mcp`.
* **Fri:** Developer community drop with curl quick-start and honest pre-live note (`simulated: true`). Log all replies and link clicks.

### Week 2: Partner Enablement & Technical Proof
* **Mon:** Threads (`wmj.ismail`): Walk through the **4-Mazhab Faraid Calculator** inside `nur.falahos.my` (`1.0.0-beta.1`) with honest draft-Wasiat caveat.
* **Tue:** LinkedIn (`wmjauhari`) Post 3: *"Exclusively SI-licensed, zero Falah services"* attaching Brochure A page preview.
* **Wed:** Send **5 Tier-2 SI outreach emails** (Infopro, Sedania Innovator, Isentric, Opus System Solutions, Heitech Padu) + warm briefing note to Amanie Advisors (channel only).
* **Thu:** LinkedIn (`wmjauhari`) Post 4: Share `webinar_02_si_partner_promo.mp4` and Malaysia market context (50 licensed institutions, BNM FSP directory 24 Dec 2026).
* **Fri:** Publish Editorial Brief 1 on `iqra.falahos.my` under **`Falah Research Institute FRI team`** on stateless Islamic succession architecture.

### Week 3: Honest Engineering & Beta Feedback Loop
* **Mon:** Threads (`wmj.ismail`): Share one real UX question for Nur Falah beta testers (no invented user counts).
* **Tue:** LinkedIn (`wmjauhari`) Post 5: *"Publishing our real status: 32/32 dry-run, 35/50 bank-gate, zero live iBaaS connected yet."* Link `developers.falahos.my/trial`.
* **Wed:** Follow up politely once with Week 1 SI contacts who did not reply, offering a 25-minute live walkthrough of `/v1/succession`.
* **Thu:** LinkedIn (`wmjauhari`) Post 6: Repurpose Brochure B (`Falah_Product_Suite_Promo_Brochure.pdf`) showing how **Falah Compo** and **Nur Falah** serve separate audiences under one brand standard.
* **Fri:** Developer community update covering `cosign` keyless signatures, CycloneDX SBOM, and OpenAPI spec-drift gate.

### Week 4: Synthesis, Refresh & Roll Forward
* **Mon:** Threads (`wmj.ismail`): Recap bugs fixed and feedback themes received from `nur.falahos.my` testers (only cite verified items).
* **Tue:** LinkedIn (`wmjauhari`) Post 7: Summary post linking `Falah_Compo_SI_Partner_Brochure.pdf`, `webinar_01_developer_promo.mp4`, and `developers.falahos.my/trial`.
* **Wed:** Follow up once with Week 2 Tier-2 SI contacts; book any pending technical walkthroughs at `jauhari.chewan@falah-consultancy.ltd`.
* **Thu:** Publish Editorial Brief 2 on `iqra.falahos.my` under **`Falah Research Institute FRI team`** on zero-PII connector patterns and PayNet OFM v1.2.3 readiness.
* **Fri:** Audit Canva folders (`FAHe1YBtroU`), retire outdated drafts, verify Buffer queue for next 4-week cycle, and confirm zero unverified claims entered published copy.

---

## 4. Strict Guardrails (Mandatory Before Every Publish)

1. **Exact Product Name:** Always spell **Falah Compo** (two words, capital F and C; never Kompo, never FalahCompo).
2. **Honest Pre-Live Status:** Explicitly state **Falah Compo** has **no live iBaaS platform connected yet** and mock toolkits are tagged `simulated: true`. Label **Nur Falah** as public beta **`1.0.0-beta.1`** with draft Wasiat outputs clearly marked as drafts for legal review.
3. **Zero Invented Numbers or Claims:** Never invent revenue, user counts, conversion rates, customer quotes, or named bank counterparties. If a metric is missing, say it is missing.
4. **Zero Accreditation / Certification Wording:** Never use words such as accredited, certified, certification, endorsed, or third-party approved.
5. **Zero Domestic Payment Rails:** Never mention DuitNow or FPX.
6. **Zero Paid Tools or Ads:** Organic Buffer CLI scheduling, GitHub, Ghost, email, and printed PDFs only.
7. **Typography Rule:** Zero em dashes anywhere in published copy (use commas or full stops).
8. **Brand Separation:** Keep **Falah Compo** dark/institutional and **Nur Falah** warm ivory/emerald teal. Keep `Jauhari Che Wan` strictly for personal memoirs; route all technical, product, and market briefs under **`Falah Research Institute FRI team`**.
