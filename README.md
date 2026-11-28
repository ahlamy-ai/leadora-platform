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

- `reputation.html` provides a tenant-scoped review inbox, branch/location registry, rating summaries, and human-reviewed reply drafts.
- Supabase tables `reputation_locations` and `reputation_reviews` store records with tenant membership RLS and owner/admin write controls.
- The current release is manual-entry mode. Live Google Business Profile review import and reply publishing are **not enabled** until a Google OAuth application, API access, scopes, and secure token handling are configured and tested.
