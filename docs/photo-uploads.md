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

## Booking calendar login

`/admin/calendar` (and the booking list/edit APIs) now need the **review** password. Staff with only the upload password are turned away.

- The public booking form still works: it can only create *pending* enquiries.
- The Apple/Google calendar feed now needs a private link. Open `/admin/calendar` and copy the link it shows.
  **Anyone already subscribed to the old link will need to re-subscribe with the new one.**
- Changing either password invalidates the feed link and signs everyone out.
- Run `supabase/migrations/20261207010000_lock_down_bookings.sql` **after** `SUPABASE_SERVICE_ROLE_KEY` is live in Vercel.
  It removes the old policies that let the public database key read and edit bookings directly.

## Logo watermark

Every photo uploaded through `/admin/photos` gets the Sparkly Space logo stamped
into its bottom-right corner when the server compresses it (`lib/image-compress.ts`).
The logo is part of the saved image, so it stays on the photo if someone downloads
it or shares it elsewhere. Before/after pairs are both stamped.

- **Rebranding:** replace `assets/watermark.png` (transparent PNG of the logo) and
  redeploy. New uploads use the new logo. Photos already uploaded keep the logo
  they were saved with, and the photos bundled in `public/images/jobs/` are not stamped.
- **Size/position:** `WATERMARK_WIDTH_RATIO`, `WATERMARK_OPACITY` and
  `WATERMARK_MARGIN_RATIO` at the top of `lib/image-compress.ts`.
