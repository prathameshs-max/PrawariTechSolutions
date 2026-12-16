# Prawari Tech Solutions website

Next.js (App Router) site for prawaritechsolutions.com, hosted on Vercel.

## Where things live

- `content/` – all wording, services, industries, contact details. Edit these to change text on the site.
- `app/` – pages. `app/api/enquiry/route.ts` receives the contact form.
- `components/` – page sections and layout.
- `lib/` – database (Neon), email (Resend), SEO, validation and animation code.
- `assets/` (repo root) – images and videos. Copied into `public/assets` before each build by `scripts/prepare-assets.mjs`.

## Settings (Vercel → Project → Environment Variables)

| Name | What it is | Set by |
| --- | --- | --- |
| `DATABASE_URL` | Neon database address for saving enquiries | Neon integration |
| `RESEND_API_KEY` | Key for sending enquiry emails | Resend integration |
| `ENQUIRY_TO` | Inbox that receives enquiry emails | Manual |
| `ENQUIRY_FROM` | Sender shown on enquiry emails (must be on the verified domain) | Manual |
| `IP_HASH_SALT` | Optional. Random text used when hashing visitor IPs for rate limiting | Manual |
| `NEXT_PUBLIC_GTM_ID` | Optional. Google Tag Manager ID; analytics stay off until set | Manual |

Never put these values in code or commit them to git.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build check
```

## Deploying

- Every push to a branch other than `main` gets a Vercel preview link.
- Merging into `main` publishes to prawaritechsolutions.com.
- To roll back: Vercel → Deployments → pick the previous production deployment → "Promote to Production".
