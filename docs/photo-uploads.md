# Staff photo uploads

Staff upload job photos at **/admin/photos**. Nothing goes on the public site until a reviewer approves it.

## One-time setup

1. **Run the migration** `supabase/migrations/20261207000000_create_job_photos.sql` in the Supabase SQL editor.
   It creates the `job_photos` table and a public `job-photos` storage bucket.
2. **Add these environment variables** in Vercel (Production and Preview), then redeploy:

   | Variable | What it is |
   | --- | --- |
   | `PHOTO_UPLOAD_PASSWORD` | Password the team uses to send photos |
   | `PHOTO_REVIEW_PASSWORD` | Password for whoever approves photos (must be different) |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only, never `NEXT_PUBLIC_`) |
   | `NEXT_PUBLIC_SUPABASE_URL` | Already used by bookings |

## How it works

- **Staff** pick a job type, add photos (or a before and after pair) and press *Send for review*.
- Photos are shrunk in the browser to about 1 MB, then re-encoded on the server as WebP (max 1600px, usually 150-300 KB).
  Re-encoding also strips EXIF, including GPS location.
- **Reviewer** signs in with the review password, can edit the headline, description, alt text and job type,
  then *Approve & publish*. The homepage strip, `/gallery` and before/after section update straight away.
- A before/after pair is approved, taken offline or deleted as one. Tick *Use the drag slider* only when both photos
  were taken from the same spot and angle.

## Limits

- Each file must be under 2 MB after the browser shrinks it, and each request under 4.2 MB (Vercel's cap is 4.5 MB).
- Changing either password signs everyone out.
- Without Supabase configured, `next dev` uses an in-memory test store. Production shows a "not connected" notice instead.
