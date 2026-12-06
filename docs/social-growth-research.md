# LEADORA Social Growth — Market and feasibility research

**Status:** Research note / proposed product extension  
**Date:** 6 December 2026  
**Evidence standard:** Distinguish official platform capabilities from LEADORA assumptions. No supplier relationships, customer demand, revenue, or live integrations are claimed.

## 1. Product thesis

Add a separate Social Growth service line to LEADORA. It should help businesses plan measurable creator and agency campaigns rather than sell follower quantities. The initial product is a managed discovery-and-brief workflow, not an automated follower-delivery system.

## 2. Verified market/platform facts

- Instagram's Creator Marketplace helps eligible brands discover and contact creators for branded content and partnership opportunities. Meta describes creator discovery, creator recommendations, project briefs, direct contact, and partnership ads. Official source: https://about.fb.com/news/2024/02/creator-marketplace-for-brands-and-creators-to-collaborate-on-instagram/
- Meta's current business guidance describes Creator Marketplace and partnership ads, including creator permissions, professional-account eligibility, ad codes, and branded-content disclosure. Availability and eligibility can vary by market/account. Official source: https://www.facebook.com/business/instagram/collaborate-with-creators
- Paid creator collaborations require clear disclosure and compliance with applicable platform advertising/branded-content policies and local law. The creator/brand agreement should specify payment, deliverables, usage rights, territories, exclusivity and timing.

## 3. Competitive landscape to validate

The market already includes:
- Native creator discovery and collaboration tools (Instagram Creator Marketplace / Meta Business Suite).
- Influencer discovery and campaign management platforms.
- Independent influencer marketing agencies and creator-management firms.
- Freelance marketplaces and direct creator-brand relationships.

**Implication:** LEADORA should not position itself as another generic creator database. Its differentiator can be a lightweight workflow connected to its existing lead, follow-up, reputation and revenue-recovery tools: campaign enquiry → partner shortlist → brief → approval → delivery evidence → outcome review → follow-up.

## 4. Initial customer segments

1. Small ecommerce brands seeking niche creator campaigns.
2. Local service businesses seeking regional creators.
3. B2B companies seeking expert creators, educators or industry voices.
4. Agencies that need a simple pipeline to manage creator enquiries and campaign delivery.

Start with one niche and one geography during validation; do not claim global supply until partners are actually verified.

## 5. Supplier acquisition model

Potential partners:
- Independent creators with professional accounts and public business contact details.
- Small influencer marketing agencies willing to accept referral or managed-campaign work.
- Production/content studios that can create sponsored short-form content.

Partner verification checklist:
- Confirm identity and business contact channel.
- Review audience geography and niche fit using creator-provided native insights where available.
- Review recent content quality and consistency.
- Check engagement quality; flag suspicious spikes, repetitive comments and unexplained audience mismatch.
- Obtain a written rate card, deliverables, cancellation/refund terms and usage-rights terms.
- Require ad/branded-content disclosure and platform-policy compliance.
- Never request passwords, session cookies, recovery codes or direct account access.

Do not scrape private data, automate follows/likes, buy followers, or promise a fixed follower count.

## 6. Revenue models to test

- Referral fee paid by a verified agency/creator after a completed campaign.
- Clearly disclosed service fee for campaign planning and coordination.
- Optional monthly campaign-management subscription after recurring demand is proven.

Illustrative economics only: on a €100 campaign, a 10–15% coordination fee would be €10–€15 before payment fees, support, refunds, taxes and acquisition costs. This is not a validated market price or forecast. Do not charge before a real supplier, customer, scope and fulfilment process are confirmed.

## 7. Zero-budget validation plan

1. Interview 10 potential business buyers in one niche; ask what they currently spend, what outcomes matter and what makes them distrust creator campaigns.
2. Interview 10 creators or small agencies; ask for audience profile, availability, rates, proof of past deliverables and preferred payment terms.
3. Manually prepare three sample campaign briefs using clearly labelled fictional examples only.
4. Try to secure one written, non-exclusive pilot agreement with a real creator/agency and one buyer with a defined objective.
5. Run one manually coordinated pilot only after scope, payment, disclosures and evidence requirements are agreed.
6. Measure cost per qualified enquiry, campaign delivery rate, reach/clicks/leads where available, buyer satisfaction and repeat intent.
7. Build automation only after repeated manual use reveals which workflow steps are worth automating.

## 8. MVP scope

**Phase 1 — no paid integrations**
- Public Social Growth landing page.
- Campaign enquiry by email/form.
- Manual creator/agency directory maintained by LEADORA.
- Campaign brief template and human approval.
- Status tracking: enquiry, shortlist, proposal, accepted, in progress, delivered, reviewed.
- Evidence upload/link and outcome notes.

**Phase 2 — after demand and partner verification**
- Authenticated creator/agency profiles.
- Search/filter by niche, geography, language, platform and format.
- Campaign requests, quotes and approvals.
- Tenant-scoped Supabase records and role-based access.
- Disclosed platform/service fees and refund handling.

**Phase 3 — only where official APIs and permissions allow**
- Approved analytics integrations and reporting.
- Payment orchestration after legal, tax and provider eligibility checks.
- No automated engagement or follower manipulation.

## 9. Risks and controls

| Risk | Control |
|---|---|
| Fake followers / engagement fraud | Verify audience evidence; no follower-count guarantees |
| Supplier non-delivery | Written scope, milestones, evidence and refund terms |
| Platform policy breach | Require disclosure and compliant partnership tools |
| Misleading performance claims | Report only evidenced metrics; label estimates |
| Privacy/security | No passwords or account credentials; collect minimal data |
| Marketplace cold start | Begin as a manually managed service, not an open marketplace |
| Payment/legal complexity | Delay checkout until supplier, jurisdiction and fulfilment model are verified |

## 10. Decision

**Recommendation: proceed with a small validation pilot, not a full marketplace build.** The concept complements LEADORA's B2B lead and follow-up workflows. The largest unknown is not the software; it is whether LEADORA can recruit trustworthy creators/agencies and acquire businesses willing to pay for a coordinated campaign.

## Sources

- Meta Newsroom, “Making it Easier for Brands and Creators to Collaborate on Instagram” (21 February 2024): https://about.fb.com/news/2024/02/creator-marketplace-for-brands-and-creators-to-collaborate-on-instagram/
- Instagram for Business, “Collaborate with creators”: https://www.facebook.com/business/instagram/collaborate-with-creators
