# LEADORA Platform

LEADORA is a global business growth platform for B2B lead discovery and qualification, sales pipeline management, outreach workflows, and revenue recovery.

## Product areas

- Lead discovery and qualification
- Sales pipeline and opportunity tracking
- Outreach and follow-up workflows
- Recovery of overdue invoices, unanswered quotes, and stalled opportunities

## Application

The static web application is served from the repository root:

- Landing page: `index.html`
- Workspace: `dashboard.html`
- Growth: `growth.html`
- Finance and recovery: `finance.html`
- Team: `team.html`
- Administration: `admin.html`
- Reputation management: `reputation.html`

## Payments backend source

Supabase Edge Function source is kept under `payments/`:

- `payments/paypal-checkout/index.ts`
- `payments/paypal-subscriptions/index.ts`

These files are source code only. They are not automatically deployed by GitHub Pages; deployment and environment secrets must be configured separately in the LEADORA Supabase project.

## Deployment

Enable GitHub Pages in repository Settings → Pages and select **GitHub Actions** as the build source. The workflow in `.github/workflows/pages.yml` publishes the static HTML files. Expected project-site base URL:

`https://ahlamy-ai.github.io/leadora-platform/`

In the LEADORA Supabase project, set the Auth Site URL to `https://ahlamy-ai.github.io/leadora-platform/` and allow `https://ahlamy-ai.github.io/leadora-platform/**` as a redirect URL. The payment Edge Function has been updated to return customers to the new project path; its CORS origin remains `https://ahlamy-ai.github.io` because GitHub Pages project sites share that origin.

## Migration status

The LEADORA application source has been copied into this independent repository. The original AHLAMY repository remains unchanged as a backup until the new deployment and backend integration are verified.

## Reputation management

- `social-growth.html` — planned creator, influencer and promotion-partner campaign enquiry page.
- `docs/social-growth-research.md` — market research, supplier verification, risks and zero-budget validation plan.
- `reputation.html` provides a tenant-scoped review inbox, branch/location registry, rating summaries, and human-reviewed reply drafts.
- Supabase tables `reputation_locations` and `reputation_reviews` store records with tenant membership RLS and owner/admin write controls.
- The current release is manual-entry mode. Live Google Business Profile review import and reply publishing are **not enabled** until a Google OAuth application, API access, scopes, and secure token handling are configured and tested.

### Google Business Profile connection setup

The secure integration endpoint is deployed as Supabase Edge Function `google-business-reputation` (custom JWT validation; refresh tokens are encrypted before storage). Before merchants can connect:

1. Request and receive Google Business Profile API access for the Google Cloud project, enable the Business Profile Account Management, Business Information and My Business APIs, and configure the OAuth consent screen. Google documents that API access approval is a prerequisite: https://developers.google.com/my-business/content/basic-setup
2. Create a **Web application** OAuth client. Add this exact authorized redirect URI:
   `https://abqgzquhuzxggmgqgcdf.supabase.co/functions/v1/google-business-reputation`
3. Add these Edge Function secrets in Supabase (never commit their values):
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `GOOGLE_OAUTH_STATE_SECRET` (random high-entropy secret)
   - `GOOGLE_TOKEN_ENCRYPTION_KEY` (base64-encoded 32 random bytes)
   - `LEADORA_SITE_URL` = `https://ahlamy-ai.github.io/leadora-platform/`
4. Each business owner signs in to LEADORA and explicitly grants the `business.manage` OAuth scope. The module can then list accounts/locations, sync reviews, and publish replies only after a separate confirmation.
5. Google API access, OAuth consent verification, and a live merchant authorization remain external prerequisites; no live Google account has been connected or tested yet.

Google review API reference: https://developers.google.com/my-business/content/review-data
