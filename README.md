# CodeBitByBit Campaign Site

Static React + Vite + Tailwind campaign site for CodeBitByBit, including the free Odia AI workshop, the ₹999 Full Stack AI App Developer programme, and the campaign home page. The deployed site is https://campaign.codebitbybit.com/.

## Routes and experiences

- `/` — campaign home page.
- `/free-odia-ai-bootcamp/` — free AI bootcamp landing page.
- `/free-odia-ai-bootcamp/watch/` — workshop watch page with the embedded YouTube player, StoryVerse screen preview, and paid programme offer.
- `/full-stack-ai-bootcamp/` — programme details, project showcase, and the existing Razorpay enrolment link.

The workshop video is YouTube ID `yCNGgr1f63U`, embedded through Plyr with the privacy-enhanced YouTube host. Playback begins on user action; browser/player storage can retain viewing position. A separate 29-second local MP4 is used for the short landing-page hero clip. StoryVerse images are UI screen previews; they are not proof of a live backend or successful payment processing.

The paid course page lists a one-month live programme, four hours per week (Saturday and Sunday, 7–9 PM), project resources and recordings, a private community, mentor support, and a ₹999 enrolment link. Access/onboarding is described by the page as following payment verification. This frontend repository contains no payment verification callback or backend, so confirmed purchase tracking must be configured in the payment integration outside this site.

Analytics events are sent to the existing GTM data layer and Meta Pixel when available. The watch route tracks page view, first play, video progress at 10%, 25%, 50%, 75%, and 90%, the ten-minute milestone, and completion. Course offer visibility, StoryVerse showcase interaction, and outbound enrolment/payment clicks are also tracked. Purchase is not emitted by this client because a click is not a confirmed payment. There is no chapter navigation: actual YouTube chapter metadata was unavailable in the inspected repository and no source video timeline was provided.

## Local development

- `npm install`
- `npm run dev` — local preview at http://localhost:5173
- `npm run build` — type-checks and outputs the static site to `dist/`

## Notes

- Hero video uses Video.js (`@videojs/react`). Its skin CSS uses cascade layers
  that conflict with Tailwind's PostCSS, so the prebuilt skin is vendored at
  `public/vendor/videojs-neutral-skin.css` (copied from
  `node_modules/@videojs/react/dist/default/presets/video/neutral-skin.css`).
- The long workshop player is Plyr wrapping YouTube IFrame playback. YouTube chapter metadata is not included in this repository, so the page does not invent chapter timestamps.

## Deploy

Push to `main` — GitHub Actions (`.github/workflows/deploy.yml`) builds the site
and deploys `dist/` to GitHub Pages automatically. The custom domain is served
from `public/CNAME`, which is copied into the build output.
