# Sparkly Space Service Review Collector

## Routes

- Customer feedback form: `/review`
- Admin dashboard: `/admin/reviews`
- Public review API: `POST /api/reviews`
- Admin review API: `/api/admin/reviews`

## Database setup

Apply `supabase/migrations/20261203000000_create_service_reviews.sql` to the Sparkly Space Supabase project.

The migration creates `public.service_reviews`, enables row-level security, allows anonymous customers to submit pending reviews, and limits public reads to reviews that are both published and explicitly approved for publication.

If the project has the Supabase Data API table-exposure allowlist enabled, expose `public.service_reviews` to the Data API for the `anon` role. Keep RLS enabled.

## Vercel environment variables

Set the following for Production and Preview, then redeploy:

- `NEXT_PUBLIC_SUPABASE_URL`: existing Sparkly Space Supabase URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: existing publishable/anon key
- `SUPABASE_SERVICE_ROLE_KEY`: the project's server-only service-role key (never prefix with NEXT_PUBLIC)
- `SPARKLYSPACE_ADMIN_PASSWORD`: a strong, unique admin password
- `SPARKLYSPACE_ADMIN_SESSION_SECRET`: a random secret of at least 32 characters

Generate a session secret locally with `openssl rand -hex 32`. Do not commit secrets to Git.

The admin API deliberately refuses access unless the admin password, session secret, and service-role key are configured. The service-role key is used only on the server and bypasses RLS for the authenticated admin actions.

## Review invitations

The dashboard creates personalised review links and opens a pre-written WhatsApp message or email in the operator's device. The operator must press Send in WhatsApp or their email client.

Automatic sending immediately after a booking is marked completed is not enabled in this phase. It requires a configured transactional email provider and WhatsApp Business Cloud API account/template, plus approved credentials. No message is sent silently.

## Moderation and privacy

- New submissions always enter the `pending` state.
- A review can only be published when the customer explicitly ticks the publication permission checkbox.
- The admin dashboard can publish, hide, or return a review to pending.
- Customers can submit feedback without providing an email address.
- Do not publish personal contact details or private customer information in the review text.
