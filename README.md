# CodeBitByBit Campaign Site

Static React + Vite + Tailwind campaign site for CodeBitByBit. The deployed site is https://campaign.codebitbybit.com/.

## Routes and experiences

- `/` — free AI campaign page with a StoryVerse project preview and links to the real NexoPlayer and Kathaa products.
- `/free-odia-ai-bootcamp/` — free YouTube session followed by the free signup form and optional WhatsApp channel.
- `/free-odia-ai-bootcamp/watch/` — legacy free-session URL; currently renders the same free-session page.
- `/full-stack-ai-bootcamp/` — ₹999 one-month guided programme, StoryVerse project walkthrough, curriculum, portfolio links, and existing Razorpay checkout.
- `/ai-bootcamp-299/` — ₹299 recorded workshop with 16 StoryVerse lessons (1:12:50 total), four API-served free previews, a Razorpay hosted payment-page embed, and WhatsApp support/share links.

The free session and ₹299 workshop use YouTube ID `yCNGgr1f63U`, embedded through Plyr with the privacy-enhanced YouTube host. Playback begins on user action. The ₹299 page presents the 15 supplied chapter times. StoryVerse images are project UI screen previews; they are not proof of a live backend or a published app. The ₹299 page uses Razorpay's hosted payment page `https://pages.razorpay.com/pl_U5wUSi9LhtianG/view`, embedded with Razorpay's official button bundle.

The ₹999 programme page lists a one-month live programme, four hours per week (Saturday and Sunday, 7–9 PM), project resources and recordings, a private community, mentor support, and the existing Razorpay enrolment link. Razorpay hosts checkout externally. This frontend repository contains no payment verification callback or backend, so it cannot send verified post-purchase access emails on its own. Automated fulfillment needs a server-side Razorpay webhook and an email provider API; keep both credentials in deployment secrets, never in frontend code.

Signup submissions on the free and ₹999 pages post to `https://lms.tavrostudio.com/api/public/leads`. The ₹299 free-preview API is `https://lms.tavrostudio.com/api/public/courses/odia-299-workshop/preview-lesson`; local Vite development uses the equivalent endpoint on `http://localhost:5007`. The LMS preview route allows cross-origin GET requests. The ₹299 hosted checkout collects payment details directly through Razorpay. The ₹999 Razorpay link is `gi2dk7aW`. Purchase access and email must be provisioned from the server after a verified Razorpay webhook; opening hosted checkout is not a payment confirmation.

If the preview request has no response headers, check public DNS and HTTPS reachability for `lms.tavrostudio.com` first. CORS headers cannot be returned until the hostname reaches the LMS. The LMS Nginx virtual host must route `lms.tavrostudio.com` to `127.0.0.1:5007`; the public preview route returns `Access-Control-Allow-Origin: *`.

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

### Build and verify the LMS preview API

The campaign is static; its API and signed video links come from the separate LMS server. On that server, after its DNS record points `lms.tavrostudio.com` to the same origin used by the LMS Nginx virtual host:

```bash
cd /opt/streamwizd/lms
git pull --ff-only origin master
bash deploy/deploy.sh lms
curl -fsS http://127.0.0.1:5007/api/health/ready
curl -fsS -H 'Origin: https://campaign.codebitbybit.com' \
  -D /tmp/odia-299-preview-headers.txt \
  -o /tmp/odia-299-preview.json \
  https://lms.tavrostudio.com/api/public/courses/odia-299-workshop/preview-lesson
grep -i 'access-control-allow-origin' /tmp/odia-299-preview-headers.txt
```

The final request should return HTTP 200, four free lessons, and an `Access-Control-Allow-Origin` header. If public DNS returns `NXDOMAIN`, add/fix the `lms` record in the authoritative DNS zone before rebuilding the LMS; rebuilding cannot create a DNS record. In the Cloudflare dashboard, a proxied CNAME from `lms` to `cms.tavrostudio.com` is suitable only when both hostnames use the same server/origin. Otherwise point `lms` at the LMS server's actual public origin address.

The campaign deploy itself remains GitHub Pages: push the built source to `main` and confirm the `Deploy to GitHub Pages` workflow succeeds.
