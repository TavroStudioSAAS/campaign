import React, { useEffect, useState } from "react";
import logo from "./assets/img/codebitbybit-logo.png";
import mentor from "./assets/img/mentor.webp";
import storyverse from "./assets/img/storyverse-screens.jpg";
import { ArrowRight, BookOpen, Check, Clock, Lock, MessageCircle, Package, Play, ShieldCheck, Sparkles, Share2 } from "lucide-react";
import { BOOTCAMP_PATH, FULLSTACK_PATH } from "./routes";
import { FREE_LESSON_WHATSAPP } from "./contact";

const PREVIEW_LESSONS_API =
  typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
    ? "http://localhost:5007/api/public/courses/odia-299-workshop/preview-lesson"
    : "https://lms.tavrostudio.com/api/public/courses/odia-299-workshop/preview-lesson";
const RAZORPAY_299_PAGE = "https://pages.razorpay.com/pl_U5wUSi9LhtianG/view";
const RAZORPAY_299_DIRECT = "https://rzp.io/rzp/R7lixWwg";

type PreviewLesson = { id: string; order: number; title: string; duration: number; playbackUrl: string };
type PreviewResponse = { success: boolean; title?: string; freeLessonCount?: number; lessons?: PreviewLesson[] };

const ALL_LESSONS: Array<{ order: number; title: string; duration: number; free: boolean }> = [
  { order: 1, title: "Welcome & AI App Bootcamp Overview", duration: 23, free: true },
  { order: 2, title: "Setup VS Code & Google Antigravity IDE", duration: 243, free: true },
  { order: 3, title: "StoryVerse App Concept & User Flow", duration: 138, free: true },
  { order: 4, title: "Preparing UI Designs & Image Assets", duration: 156, free: true },
  { order: 5, title: "Free Tech Stack: Firebase, Netlify & Razorpay", duration: 260, free: false },
  { order: 6, title: "Generating the App Blueprint With ChatGPT", duration: 166, free: false },
  { order: 7, title: "Flutter & Google AI Studio Alternatives", duration: 351, free: false },
  { order: 8, title: "VS Code Workspace & Free-Tier Prompt Setup", duration: 343, free: false },
  { order: 9, title: "Building the App With Google Antigravity", duration: 136, free: false },
  { order: 10, title: "Android Emulator Setup With Genymotion", duration: 444, free: false },
  { order: 11, title: "Firebase Project & Database Setup", duration: 406, free: false },
  { order: 12, title: "Flutter Folder Structure & App Assets", duration: 174, free: false },
  { order: 13, title: "Backend & Razorpay Payment Integration", duration: 185, free: false },
  { order: 14, title: "Automated Build Testing & Error Fixing", duration: 365, free: false },
  { order: 15, title: "Completed StoryVerse App Live Demo", duration: 400, free: false },
  { order: 16, title: "Next Workshop & Full Bootcamp Details", duration: 580, free: false },
];

const takeaways = [
  "Turn an app idea into a structured screen-by-screen blueprint using ChatGPT.",
  "Set up VS Code + Google Antigravity IDE with a free-tier AI prompt workflow.",
  "Run and test your Flutter Android app live inside Genymotion Emulator.",
  "Connect a real Firebase project and database without backend guesswork.",
  "Integrate Razorpay test-mode checkout plus automated build testing & error fixing.",
  "Download storyverse_assets.zip — all UI designs, story graphics & starter assets.",
];

const whoCards = [
  {
    tag: "Students & Beginners",
    title: "Never Built an App Before?",
    desc: "Start from tool setup in Lesson 02 and learn in clear Odia how AI coding agents generate, connect, and debug real Flutter code.",
  },
  {
    tag: "Creators & Side-Hustlers",
    title: "Want Your Own Digital App?",
    desc: "Reuse the StoryVerse e-book & story store architecture, Firebase setup, and included storyverse_assets.zip pack.",
  },
  {
    tag: "Developers & Builders",
    title: "Switching to AI Coding Agents?",
    desc: "See how ChatGPT, VS Code, Google Antigravity, Genymotion emulator, and automated error-fixing work together end-to-end.",
  },
];

function formatDuration(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function PaidBootcampPage() {
  const [lessons, setLessons] = useState<PreviewLesson[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<number>(1);
  const [lessonsLoading, setLessonsLoading] = useState(true);
  const [lessonsError, setLessonsError] = useState("");
  const [retryAttempt, setRetryAttempt] = useState(0);
  const [videoError, setVideoError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    fetch(PREVIEW_LESSONS_API, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error(`The lesson service returned ${response.status}.`);
        return await response.json() as PreviewResponse;
      })
      .then(data => {
        const freeLessons = (data.lessons ?? []).filter(lesson => lesson.order >= 1 && lesson.order <= 4 && lesson.playbackUrl).sort((a, b) => a.order - b.order);
        if (!data.success || freeLessons.length === 0) throw new Error("Free lessons are temporarily unavailable.");
        setLessons(freeLessons);
        setSelectedOrder(freeLessons[0].order);
      })
      .catch(error => {
        if (error.name !== "AbortError") {
          console.error("Could not load free course previews", error);
          setLessonsError("Free previews couldn't load. Check your connection and try again.");
        }
      })
      .finally(() => { if (!controller.signal.aborted) setLessonsLoading(false); });
    return () => controller.abort();
  }, [retryAttempt]);

  useEffect(() => {
    const scriptId = "razorpay-embed-btn-js";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.defer = true;
      script.id = scriptId;
      script.src = "https://cdn.razorpay.com/static/embed_btn/bundle.js";
      document.body.appendChild(script);
    } else {
      const razorpay = (window as Window & { __rzp__?: { init?: () => void } }).__rzp__;
      razorpay?.init?.();
    }
  }, []);

  const selectedLesson = lessons.find(l => l.order === selectedOrder) || null;
  const activeMeta = ALL_LESSONS.find(l => l.order === selectedOrder) || ALL_LESSONS[0];
  const shareUrl = typeof window !== "undefined" ? window.location.href : "https://campaign.codebitbybit.com/ai-bootcamp-299";

  async function shareCourse() {
    const shareData = { title: "Build an Android App with AI in Odia — ₹299", text: "Plan and build the StoryVerse Flutter app through 16 practical lessons in Odia + English.", url: shareUrl };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch { /* User may cancel the share sheet. */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(shareUrl);
      window.alert("Course link copied. You can paste it into WhatsApp.");
    }
  }

  function pickLesson(order: number, isFree: boolean) {
    if (!isFree) {
      document.getElementById("price")?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setSelectedOrder(order);
    document.getElementById("hero-player")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return <div className="min-h-screen overflow-x-clip bg-[#0b1020] text-white" style={{ paddingTop: "var(--safe-area-inset-top)" }}>
    <header className="sticky z-40 border-b border-white/10 bg-[#0b1020]/95 backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-2">
          <img src={logo} alt="CodeBitByBit" className="h-9 w-9 rounded-xl" />
          <span className="font-display text-lg font-extrabold">CodeBitByBit</span>
        </a>
        <nav className="hidden items-center gap-5 text-sm font-semibold text-white/75 md:flex">
          <a href="#hero-player" className="hover:text-amber-300">4 Free Lessons</a>
          <a href="#curriculum" className="hover:text-amber-300">16-Lesson Syllabus</a>
          <a href="#assets" className="hover:text-amber-300">StoryVerse Assets</a>
        </nav>
        <a href="#price" className="rounded-full bg-[#ff6b1a] px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-orange-900/30">
          Enroll — ₹299 <span className="ml-1 text-xs line-through opacity-75">₹999</span>
        </a>
      </div>
    </header>

    <main>
      {/* HERO WITH EMBEDDED FREE LESSON VIDEO PREVIEW */}
      <section className="hero-bg border-b border-white/10">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-16 lg:grid-cols-[1.02fr_.98fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#211500]">
              <Sparkles size={14} /> Odia + English · First 4 Lessons Free
            </span>
            <h1 className="font-display mt-5 text-[clamp(2.1rem,7vw,3.85rem)] font-extrabold leading-[1.04] tracking-tight">
              Build a Real Android App with AI, <span className="text-amber-300">Step by Step in Odia.</span>
            </h1>
            <p lang="or" className="font-odia mt-4 text-lg font-bold leading-8 text-amber-200/95 sm:text-xl">
              AI ସାହାଯ୍ୟରେ ନିଜର Mobile App କିପରି ତିଆରି ହୁଏ — Step-by-Step ଓଡ଼ିଆରେ ଶିଖନ୍ତୁ!
            </p>
            <p className="mt-3 max-w-xl text-base leading-7 text-white/80">
              Plan and build <strong className="text-white">StoryVerse</strong>, a Flutter story-shopping app, through 16 practical lessons in Odia + English. Learn with ChatGPT, Google Antigravity, Firebase and Razorpay test mode. <strong className="text-emerald-300">Watch the first four lessons free.</strong>
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5 text-xs font-bold text-white/85">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1.5 text-emerald-300"><Check size={14} /> 4 Free Preview Videos</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5"><Clock size={14} className="text-amber-300" /> 16 Step-by-Step Lessons</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5"><Package size={14} className="text-amber-300" /> Includes storyverse_assets.zip</span>
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#price" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-orange-950/40 transition hover:-translate-y-0.5">
                Unlock All 16 Lessons — ₹299 <span className="text-xs line-through opacity-75">₹999</span> <ArrowRight size={17} />
              </a>
              <a href="#curriculum" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-4 text-sm font-bold text-white hover:bg-white/10">
                <BookOpen size={16} /> See Full 16-Lesson Syllabus
              </a>
            </div>
            <p className="mt-3 flex items-center gap-2 text-xs text-white/60">
              <ShieldCheck size={15} className="text-emerald-300" /> ₹299 course price · ₹999 listed price · 16 lessons with project assets
            </p>
            <button type="button" onClick={shareCourse} className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white/80 hover:border-emerald-300/50 hover:text-white"><Share2 size={16} /> Share this course</button>
          </div>

          {/* LIVE VIDEO PREVIEW PLAYER IN HERO */}
          <div id="hero-player" className="rounded-[1.6rem] border border-amber-300/30 bg-[#11182b] p-3 shadow-2xl shadow-black/50 sm:p-4">
            <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
              <span className="truncate text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Free Preview · Lesson {String(activeMeta.order).padStart(2, "0")} ({formatDuration(activeMeta.duration)})
              </span>
              <span className="shrink-0 rounded-full bg-emerald-400/20 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-300">FREE</span>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
              {selectedLesson ? (
                <video
                  key={selectedLesson.id}
                  controls
                  playsInline
                  preload="metadata"
                  poster={storyverse}
                  className="h-full w-full"
                  src={selectedLesson.playbackUrl}
                  onError={() => setVideoError("This lesson video couldn't play. Try another preview or reload the page.")}
                  onLoadedData={() => setVideoError("")}
                >
                  Your browser does not support HTML video.
                </video>
              ) : (
                <div className="relative flex h-full w-full items-center justify-center">
                  <img src={storyverse} alt="StoryVerse workshop preview" className="h-full w-full object-cover opacity-35" />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <span className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-300 text-[#211500]">
                      <Play size={20} fill="currentColor" />
                    </span>
                    <p className="text-sm font-bold text-white" role={lessonsError ? "alert" : "status"}>
                      {lessonsLoading ? "Loading free preview…" : lessonsError}
                    </p>
                    {!lessonsLoading && lessonsError && (
                      <button
                        type="button"
                        onClick={() => { setLessonsError(""); setLessonsLoading(true); setRetryAttempt(attempt => attempt + 1); }}
                        className="mt-3 rounded-full bg-amber-300 px-4 py-2 text-xs font-extrabold text-[#211500]"
                      >
                        Retry preview
                      </button>
                    )}
                  </div>
                </div>
              )}
              {selectedLesson && videoError && (
                <p role="alert" className="absolute inset-x-3 bottom-3 rounded-lg bg-black/80 px-3 py-2 text-center text-sm font-bold text-white">
                  {videoError}
                </p>
              )}
            </div>
            <p className="mt-2.5 truncate px-1 text-sm font-bold text-white">
              {String(activeMeta.order).padStart(2, "0")}. {activeMeta.title}
            </p>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {ALL_LESSONS.slice(0, 4).map(l => {
                const active = selectedOrder === l.order;
                const available = lessons.some(lesson => lesson.order === l.order);
                return (
                  <button
                    key={l.order}
                    type="button"
                    onClick={() => pickLesson(l.order, true)}
                    disabled={!available}
                    className={`rounded-xl border px-2.5 py-2 text-left transition ${
                      active
                        ? "border-amber-300 bg-amber-300/15 text-amber-200"
                        : "border-white/10 bg-white/[.04] text-white/75 hover:border-amber-300/40"
                    } ${!available ? "cursor-not-allowed opacity-45" : ""}`}
                  >
                    <span className="block text-[11px] font-extrabold">Lesson 0{l.order}</span>
                    <span className="block text-[10px] opacity-75">{formatDuration(l.duration)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WHO IS THIS FOR */}
      <section className="bg-[var(--surface)] px-4 py-14 text-[var(--ink)] sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-orange-700">Why This ₹299 Workshop?</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold sm:text-4xl">Built for People Who Want to Ship, Not Just Watch</h2>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">A practical beginner path from setting up your tools to building and testing a Flutter Android app with AI assistance.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {whoCards.map(c => (
              <div key={c.tag} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6 shadow-sm">
                <span className="inline-block rounded-full bg-[#fff0d5] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#9a4a00]">{c.tag}</span>
                <h3 className="font-display mt-3 text-xl font-extrabold">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT YOU'LL WALK AWAY WITH + STORYVERSE PROJECT */}
      <section className="bg-[var(--surface)] px-4 pb-14 text-[var(--ink)] sm:px-6 sm:pb-20">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[.16em] text-orange-700">What You’ll Walk Away With</p>
              <h2 className="font-display mt-2 text-3xl font-extrabold sm:text-4xl">Everything Included in Your ₹299 Enrollment</h2>
              <ul className="mt-6 grid gap-3">
                {takeaways.map(item => (
                  <li key={item} className="flex gap-3 rounded-xl border border-[var(--line)] bg-[var(--card)] p-4">
                    <Check size={19} className="mt-0.5 shrink-0 text-emerald-600" />
                    <span className="text-sm font-semibold leading-6">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="overflow-hidden rounded-[1.6rem] bg-[#11182b] text-white shadow-xl">
              <img src={storyverse} alt="StoryVerse app screens from the workshop project" loading="lazy" className="aspect-[4/3] w-full object-cover" />
              <div className="p-6">
                <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">Included Project</p>
                <h3 className="font-display mt-2 text-2xl font-extrabold">StoryVerse: E-Book &amp; Story Shopping App</h3>
                <p className="mt-2 text-sm leading-6 text-white/75">Follow the concept, user flow, interface planning, Flutter build, Firebase database, and Razorpay test checkout across all 16 lessons.</p>
              </div>
            </div>
          </div>

          {/* STORYVERSE ASSETS HIGHLIGHT BOX */}
          <div id="assets" className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-[1.6rem] border border-orange-300/60 bg-[#fff7ed] p-6 sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-orange-700">Enrolled-Only Bonus Pack</p>
              <h3 className="font-display mt-1 text-2xl font-extrabold text-[var(--ink)]">📦 StoryVerse Project Assets (<code>storyverse_assets.zip</code>)</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Downloadable UI designs, story covers and starter files used in the lessons. Available with the full course after your payment is confirmed.</p>
            </div>
            <a href="#price" className="inline-flex items-center gap-2 rounded-full bg-[#ff6b1a] px-6 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-orange-900/20">
              Unlock Assets &amp; All 16 Lessons — ₹299 <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* FULL 16-LESSON CURRICULUM */}
      <section id="curriculum" className="bg-[#0b1020] px-4 py-14 text-white sm:px-6 sm:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-300">16 Step-By-Step Video Lessons</p>
            <h2 className="font-display mt-3 text-3xl font-extrabold sm:text-4xl">Complete Workshop Curriculum</h2>
            <p className="mt-3 text-sm text-white/70">Preview lessons 01–04 in the player above. The remaining 12 lessons and project assets are included with the ₹299 course.</p>
          </div>
          <ol className="mt-8 grid gap-3 sm:grid-cols-2">
            {ALL_LESSONS.map(lesson => (
              <li key={lesson.order}>
                <button
                  type="button"
                  onClick={() => pickLesson(lesson.order, lesson.free)}
                  className={`flex h-full w-full items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                    lesson.free
                      ? "border-emerald-400/35 bg-emerald-400/[.07] hover:border-emerald-300"
                      : "border-white/10 bg-white/[.03] hover:border-amber-300/40"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className={`font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-extrabold ${
                      lesson.free ? "bg-emerald-400/20 text-emerald-300" : "bg-white/10 text-white/70"
                    }`}>
                      {String(lesson.order).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-bold text-white">{lesson.title}</span>
                      <span className="mt-0.5 block text-xs text-white/55">{formatDuration(lesson.duration)}</span>
                    </div>
                  </div>
                  <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                    lesson.free ? "bg-emerald-400/20 text-emerald-300" : "bg-amber-300/15 text-amber-300"
                  }`}>
                    {lesson.free ? <><Play size={11} fill="currentColor" /> Watch Free</> : <><Lock size={11} /> ₹299</>}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[var(--surface)] px-4 py-12 text-[var(--ink)] sm:px-6 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-center text-3xl font-extrabold">Common Questions</h2>
          <div className="mt-6 grid gap-3">
            <details className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
              <summary className="cursor-pointer font-bold">Do I need prior coding or Flutter experience?</summary>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">No. We start from installing VS Code and Google Antigravity in Lesson 02 and explain every step in Odia with English technical terms.</p>
            </details>
            <details className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
              <summary className="cursor-pointer font-bold">Do I need paid AI subscriptions to follow along?</summary>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">The lessons demonstrate free-tier options for AI prompts, Firebase, Netlify and Razorpay test mode. Each service may have usage limits or change its free plan.</p>
            </details>
            <details className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
              <summary className="cursor-pointer font-bold">Can I watch the first 4 lessons before paying ₹299?</summary>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Yes — Lessons 01–04 are unlocked right in the hero player above so you can verify the teaching style and audio clarity before enrolling.</p>
            </details>
            <details className="rounded-xl border border-[var(--line)] bg-[var(--card)] p-5">
              <summary className="cursor-pointer font-bold">How do I get Lessons 05–16 and storyverse_assets.zip?</summary>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">After payment is confirmed, use the same email at checkout and in your course portal. If access does not appear, contact us on WhatsApp.</p>
            </details>
          </div>
        </div>
      </section>

      {/* INSTRUCTOR */}
      <section className="bg-[var(--surface)] px-4 pb-14 text-[var(--ink)] sm:px-6 sm:pb-16">
        <div className="mx-auto grid max-w-5xl items-center gap-6 rounded-[1.6rem] border border-[var(--line)] bg-[var(--card)] p-5 sm:p-8 md:grid-cols-[140px_1fr]">
          <img src={mentor} alt="Chandrakanta Behera, CodeBitByBit instructor" loading="lazy" className="mx-auto h-32 w-32 rounded-2xl object-cover" />
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-orange-700">Instructor</p>
            <h2 className="font-display mt-1 text-2xl font-extrabold">Chandrakanta Behera</h2>
            <p className="mt-2 leading-7 text-[var(--muted)]">Practical AI engineering &amp; mobile app development taught in Odia + English.</p>
            <a href="https://chandrakantabehera.dev/" target="_blank" rel="noopener" className="mt-3 inline-flex items-center gap-2 font-bold text-orange-700">View instructor profile <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* CHECKOUT CTA */}
      <section id="price" className="scroll-mt-20 bg-[#0b1020] px-4 py-14 text-white sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-[1.8rem] border border-amber-300/30 bg-[#11182b] p-6 shadow-2xl sm:p-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[.16em] text-amber-300">One-time payment · Course access after confirmation</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold">Unlock All 16 Lessons + StoryVerse Assets</h2>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/75">
              <span>✓ 16 HD Lessons</span>
              <span>✓ storyverse_assets.zip</span>
              <span>✓ Odia + English</span>
            </div>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">Use the same active email at Razorpay checkout and in your course portal so your enrollment can be matched. Study at your own pace; WhatsApp support is optional.</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <div className="text-center">
              <span className="font-display text-5xl font-extrabold text-amber-300">₹299</span>
              <span className="ml-2 text-xl font-bold text-white/45 line-through">₹999</span>
            </div>
            <div className="razorpay-embed-btn" data-url={RAZORPAY_299_PAGE} data-text="Pay ₹299 Now" data-color="#FF6B1A" data-size="large" />
            <a href={RAZORPAY_299_DIRECT} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 underline">
              Or open direct Razorpay ₹299 link ↗
            </a>
            <a href={FREE_LESSON_WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white/80 hover:text-white">
              <MessageCircle size={15} /> Questions? Ask on WhatsApp
            </a>
            <a href={`https://wa.me/?text=${encodeURIComponent(`Check out this ₹299 AI app development course in Odia: ${shareUrl}`)}`} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-2.5 text-xs font-bold text-emerald-200 hover:bg-emerald-400/20">
              <Share2 size={15} /> Share on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>

    <footer className="bg-[#080c18] px-4 py-7 text-center text-sm text-white/55">
      <a href={BOOTCAMP_PATH} className="text-amber-300">Watch free AI bootcamp</a>
      <span className="px-3">·</span>
      <a href={FULLSTACK_PATH} className="text-white/70">6-Week Course (₹999)</a>
    </footer>
  </div>;
}
