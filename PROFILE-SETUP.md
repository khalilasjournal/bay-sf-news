# Bay.SF reader accounts

The site uses Supabase Auth email links. A signed-in reader's display name is stored in that reader's Auth user metadata. It is a display preference and must never be used to grant permissions. Guests can continue using browser-local preferences.

To activate accounts, enter the Supabase project URL and **publishable key** in profile-config.js. Never place a secret or service-role key in the site or repository.

In Supabase Auth, enable email sign-in and signups, configure the production Site URL and allow the exact deployed profile.html callback URL. Configure an approved SMTP sender for public signup, then verify a new account, sign-out, and display name persistence across browsers before releasing.
