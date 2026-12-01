# silversyncx.com

Website for Silver Sync X: Web Solutions, Automation, Business Growth.

## Files
- `index.html`: the whole website (one page: services, how it works, UK offer, quote form)
- `functions/api/leads.js`: saves each quote request to Cloudflare D1 (`POST /api/leads`)
- `schema.sql`: the `leads` table (only for a new database)

## How the quote form works
1. The visitor picks services and fills in their details.
2. The lead is saved to D1 through `/api/leads`.
3. The visitor is sent to WhatsApp (+254 185 555 431) with a ready-written message.
   If saving fails, the WhatsApp step still works, so no lead is lost.

## Deploy (Cloudflare Pages)
1. Create a new GitHub repo (e.g. `silversyncx-website`) and upload these files, keeping the folder structure.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick the repo.
   Framework preset: None. Build command: (empty). Output directory: `/`.
3. Database:
   - Reuse the existing D1 database, or create a new one: `wrangler d1 create ssx-leads`
   - New database only: `wrangler d1 execute ssx-leads --remote --file=schema.sql`
   - Pages project → Settings → Bindings → add a D1 binding named `DB` → redeploy.
4. Custom domain: Pages project → Custom domains → add `silversyncx.com` and `www.silversyncx.com`.
   At Truehost, either point the nameservers to Cloudflare (recommended) or add the CNAME records Cloudflare shows.
5. Optional: redirect `silversyncx.co.ke` and the old `silversyncai.com` to `https://silversyncx.com`
   (Cloudflare → Rules → Redirect Rules, 301).

## Before going live
- Swap the drawn SSX mark for the official logo image if you prefer (look for `<symbol id="mark">`).
- Email shown: info@silversyncx.com
- Update the social links if the @SilverSyncX handles change.
- Point the CRM dashboard (`/admin/`) and Cloudflare Access at the new domain.
