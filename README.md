# Slate Files

A minimal file library — sign in with an emailed one-time code, then add and
browse Google Drive files saved to your account.

**Live demo:** https://zvir-oleksii.github.io/slate-files/

## Stack

- React 19 + TypeScript
- Vite 6 + Tailwind CSS 4
- Radix UI primitives
- React Hook Form + Zod
- Supabase (auth, Postgres, edge functions)

## Running locally

```bash
npm install
cp .env.example .env   # fill in your Supabase project URL and anon key
npm run dev
```

## Backend

`supabase/` holds the schema and the edge function:

- `migrations/` — the `files` table with row-level security, so each user only
  ever sees their own rows, plus a `get_total_file_size()` aggregate
- `functions/google-drive-metadata/` — a Deno function that fetches file
  metadata from the Drive API; it needs a `GOOGLE_DRIVE_API_KEY` secret set on
  the project

Apply and deploy with:

```bash
supabase db push
supabase functions deploy google-drive-metadata
```

## Notes

Auth is a passwordless email OTP flow. The deployed URL has to be listed in the
project's redirect URLs, otherwise the code in the email lands nowhere.
