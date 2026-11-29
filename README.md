# CodeBitByBit Campaign Site

Static React + Vite + Tailwind campaign site for CodeBitByBit. The deployed site is https://campaign.codebitbybit.com/.

## Routes and experiences

- `/` — free AI campaign page with a StoryVerse project preview and links to the real NexoPlayer and Kathaa products.
- `/free-odia-ai-bootcamp/` — free YouTube session followed by the free signup form and optional WhatsApp channel.
- `/free-odia-ai-bootcamp/watch/` — legacy free-session URL; currently renders the same free-session page.
- `/full-stack-ai-bootcamp/` — ₹999 one-month guided programme, StoryVerse project walkthrough, curriculum, portfolio links, and existing Razorpay checkout.
- `/ai-bootcamp-299/` — existing ₹299 recorded Odia workshop page with the 1:12:34 StoryVerse recording, 15 timestamped chapters, test-mode payment disclosure, and prefilled WhatsApp links.

The free session and ₹299 workshop use YouTube ID `yCNGgr1f63U`, embedded through Plyr with the privacy-enhanced YouTube host. Playback begins on user action. The ₹299 page presents the 15 supplied chapter times. StoryVerse images are project UI screen previews; they are not proof of a live backend, a published app, or successful live payment processing. A verified direct checkout URL for the ₹299 offer is not present in the repository.

The ₹999 programme page lists a one-month live programme, four hours per week (Saturday and Sunday, 7–9 PM), project resources and recordings, a private community, mentor support, and the existing Razorpay enrolment link. Razorpay hosts checkout externally. This frontend repository contains no payment verification callback or backend, so it cannot send verified post-purchase access emails on its own. Automated fulfillment needs a server-side Razorpay webhook and an email provider API; keep both credentials in deployment secrets, never in frontend code.

Signup submissions on the free, ₹299 and ₹999 pages post to `https://lms.tavrostudio.com/api/public/leads`. Paid submissions redirect to their Razorpay link only after the lead API reports success. The current Razorpay links are ₹299 `R7lixWwg` and ₹999 `gi2dk7aW`. The server must allow CORS from `https://campaign.codebitbybit.com` (and `http://localhost:5173` for local testing). Purchase access and email must be provisioned from the server after a verified Razorpay webhook; a form submission or checkout redirect is not a payment confirmation.

Analytics events use the existing GTM data layer and Meta Pixel when available. Outbound payment clicks are not treated as confirmed purchases; payment confirmation requires an external verified event.

## Local development

- `npm install`
- `npm run dev` — local preview at http://localhost:5173
- `npm run build` — type-checks and outputs the static site to `dist/`

## Notes

- The long workshop player is Plyr wrapping YouTube IFrame playback. YouTube chapter metadata is not included in this repository, so the page does not invent chapter timestamps.

## Deploy

Push to `main` — GitHub Actions (`.github/workflows/deploy.yml`) builds the site
and deploys `dist/` to GitHub Pages automatically. The custom domain is served
from `public/CNAME`, which is copied into the build output.
