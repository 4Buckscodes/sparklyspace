-- Supabase Migration: stop the public database key from reading or editing bookings
--
-- The first bookings migration let the anon (public) key read, insert and update
-- every booking directly against Supabase, which bypasses the website's admin
-- login and exposes customer names, phones, emails and addresses.
--
-- After this, only the Next.js server (using the service role key) can touch
-- bookings. Customers still book through the website, which inserts for them.
--
-- RUN THIS ONLY AFTER SUPABASE_SERVICE_ROLE_KEY IS SET IN VERCEL AND REDEPLOYED.
-- Without that key the booking form would be unable to save bookings.

DROP POLICY IF EXISTS "Allow public booking creation" ON public.bookings;
DROP POLICY IF EXISTS "Allow public booking reading" ON public.bookings;
DROP POLICY IF EXISTS "Allow public booking updating" ON public.bookings;

-- "Allow service role full access" (already present) keeps the server working.
