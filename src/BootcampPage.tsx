import React, { useEffect, useState } from "react";
import logo from "./assets/img/codebitbybit-logo.png";
import liveImg from "./assets/img/live-workshop.webp";
import storyverseImg from "./assets/img/storyverse-screens.jpg";
import PlyrYoutubePlayer from "./PlyrYoutubePlayer";
import { ArrowRight, Check, Lock, MessageCircle, Play, Sparkles } from "lucide-react";
import { FULLSTACK_PATH, PAID_BOOTCAMP_PATH } from "./routes";
import { FREE_LESSON_WHATSAPP } from "./contact";
import LeadCaptureForm from "./LeadCaptureForm";

const CHANNEL = "https://whatsapp.com/channel/0029VbDnzsqHrDZpCa9z473T";
const YT_WORKSHOP_ID = "yCNGgr1f63U";
const UNLOCK_STORAGE_KEY = "free_odia_ai_workshop_unlocked";
const learn = ["Understand everyday AI tools", "Write useful prompts and improve results", "Explore apps, websites, games, audio and video", "Follow practical examples in Odia + English", "Get updates and learning support through WhatsApp"];

export default function BootcampPage() {
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(UNLOCK_STORAGE_KEY) === "1") {
        setUnlocked(true);
      }
    } catch {
      /* ignore storage errors */
    }
  }, []);

  function handleUnlock() {
    setUnlocked(true);
    try {
      window.localStorage.setItem(UNLOCK_STORAGE_KEY, "1");
    } catch {
      /* ignore storage errors */
    }
  }

  return <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[#0b1020] text-white" style={{ paddingTop: "var(--safe-area-inset-top)" }}>
    <header className="sticky z-40 border-b border-white/10 bg-[#0b1020]/95 backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}><div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"><a href="/" className="flex items-center gap-2"><img src={logo} alt="CodeBitByBit" className="h-9 w-9 rounded-xl" /><span className="font-display text-lg font-extrabold">CodeBitByBit</span></a><a href="#free-registration" className="rounded-full bg-amber-300 px-4 py-2.5 text-sm font-extrabold text-[#211500]">Join free</a></div></header>
    <main>
      <section className="hero-bg"><div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-18 lg:grid-cols-[1.05fr_.95fr]"><div><span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-extrabold text-emerald-300"><Sparkles size={14} /> FREE AI BOOTCAMP</span><h1 className="font-display mt-5 text-[clamp(2.4rem,8vw,4.3rem)] font-extrabold leading-[1.02]">Learn AI in Odia.<br /><span className="text-amber-300">Make something real.</span></h1><p className="mt-5 max-w-xl text-lg leading-8 text-white/80">A free, welcoming starting point for beginners. Learn how to use AI tools and turn your ideas into apps, websites, games and creative projects. No coding experience required.</p><div className="mt-6 flex flex-col gap-3 sm:flex-row"><a href="#free-registration" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-6 py-4 font-extrabold"><Play size={18} className="fill-current" /> Unlock 1-hour free session <ArrowRight size={18} /></a><a href={FREE_LESSON_WHATSAPP} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-4 font-bold"><MessageCircle size={18} /> Request lesson on WhatsApp</a></div><p className="mt-3 text-xs text-white/55">Free to join. Submit your name, email &amp; mobile number to unlock the full 1-hour workshop video.</p></div><img src={liveImg} alt="Learners taking part in a live AI bootcamp" className="w-full rounded-[1.75rem] border border-white/15 object-cover shadow-2xl" /></div></section>
      <section id="free-session" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16">
        <div className="rounded-[1.7rem] border border-white/10 bg-[#11182b] p-4 text-white shadow-2xl sm:p-7">
          <div className="mb-4">
            <p className="inline-flex items-center gap-2 rounded-full bg-amber-300/15 px-3 py-1.5 text-xs font-extrabold text-amber-300"><Play size={14} className="fill-current" /> FREE AI SESSION • 1 HOUR • ODIA</p>
            <h2 className="font-display mt-3 text-2xl font-extrabold sm:text-3xl">{unlocked ? "Watch the 1-hour free AI bootcamp session" : "Unlock the 1-hour free AI bootcamp session"}</h2>
            <p className="mt-2 text-sm leading-6 text-white/65">{unlocked ? "Your workshop is unlocked! Watch below and join our WhatsApp channel for updates & community support." : "Enter your name, email, and mobile number below to unlock and watch the full 1-hour workshop immediately."}</p>
          </div>
          {unlocked ? (
            <>
              <PlyrYoutubePlayer videoId={YT_WORKSHOP_ID} title="Free Odia AI Bootcamp Session" />
              <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5 sm:flex-row sm:items-center">
                <div>
                  <p className="font-extrabold text-emerald-300">Next Step: Join Our WhatsApp Channel &amp; Group</p>
                  <p className="mt-1 text-sm text-white/75">Get workshop notes, AI prompts, live session links, and community support directly on WhatsApp.</p>
                </div>
                <a href={CHANNEL} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#18a34a] px-5 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-600">
                  <MessageCircle size={17} /> Join WhatsApp Channel
                </a>
              </div>
            </>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b1020]">
              <img src={liveImg} alt="1-hour Free Odia AI Bootcamp preview" className="aspect-video w-full object-cover opacity-35" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <span className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-full bg-amber-300 text-[#211500] shadow-lg">
                  <Lock size={24} />
                </span>
                <p className="font-display text-xl font-extrabold text-white sm:text-2xl">1-Hour Free Workshop Locked</p>
                <p className="mt-1 max-w-md text-sm text-white/75">Submit the quick form right below to unlock the full video and get the link in your email.</p>
              </div>
            </div>
          )}
          <div id="free-registration" className="mt-5 scroll-mt-24">
            {!unlocked && (
              <LeadCaptureForm
                productId="free-odia-ai-workshop"
                productType="course"
                interest="free-odia-ai-workshop"
                kind="free-course"
                content="FREE_WORKSHOP_WATCH_REQUEST"
                funnelEvent="free_workshop_unlocked"
                source="free-workshop-gate"
                submitLabel="Unlock & Watch Free Workshop"
                title="Register free to watch the 1-hour session"
                className="border-amber-300/20"
                onSuccess={handleUnlock}
              />
            )}
          </div>
        </div>
      </section>
      <section className="bg-[var(--surface)] px-4 py-14 text-[var(--ink)] sm:px-6 sm:py-20"><div className="mx-auto max-w-6xl"><div className="mx-auto max-w-2xl text-center"><h2 className="font-display text-3xl font-extrabold sm:text-4xl">What you’ll explore</h2><p className="mt-3 leading-7 text-[var(--muted)]">Simple explanations and practical ways to put AI to work, at your own pace.</p></div><ul className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-2">{learn.map(item => <li key={item} className="flex gap-3 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5"><Check className="mt-0.5 shrink-0 text-emerald-600" size={20} /><span className="font-semibold">{item}</span></li>)}</ul><div className="mt-10 grid items-center gap-6 overflow-hidden rounded-[1.6rem] bg-[#11182b] text-white md:grid-cols-[.9fr_1.1fr]"><img src={liveImg} alt="A practical AI learning session" loading="lazy" className="h-full min-h-56 w-full object-cover" /><div className="p-6 sm:p-9"><p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">A simple way to get started</p><h3 className="font-display mt-3 text-2xl font-extrabold">One idea, one step at a time.</h3><p className="mt-3 leading-7 text-white/70">Register for the free workshop. Join the WhatsApp channel if you’d also like workshop announcements and community updates.</p><div className="mt-5 flex flex-col gap-3 sm:flex-row"><a href="#free-registration" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-5 py-3.5 font-extrabold">Register free <ArrowRight size={17} /></a><a href={CHANNEL} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#18a34a] px-5 py-3.5 font-extrabold"><MessageCircle size={17} /> WhatsApp</a></div></div></div></div></section>
      <section data-track-area="watch_course_offer" className="bg-[#0b1020] px-4 py-14 text-white sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-8 overflow-hidden rounded-[1.8rem] border border-amber-300/30 bg-[#11182b] p-6 shadow-2xl sm:p-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider text-[#211500]">
              <Sparkles size={14} /> 1-Month Live Programme · ₹999
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Want to become an <span className="text-amber-300">AI-Powered App Developer?</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-white/75">
              Want to explore more and build real apps from scratch? Check out our <strong className="text-white">Full Stack AI App Developer Bootcamp (₹999)</strong> — 1 month of live weekend classes in Odia + English, 3–4 guided app projects, Firebase, Razorpay checkout, and Play Store release prep.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href={FULLSTACK_PATH} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-6 py-4 text-base font-extrabold text-white shadow-xl shadow-orange-950/40 transition hover:-translate-y-0.5">
                Explore ₹999 Bootcamp &amp; Enroll <ArrowRight size={18} />
              </a>
              <a href={PAID_BOOTCAMP_PATH} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-4 text-sm font-bold text-white hover:bg-white/10">
                Or start with ₹299 StoryVerse Course
              </a>
            </div>
          </div>
          <a href={FULLSTACK_PATH} className="group relative block overflow-hidden rounded-2xl border border-white/15 bg-[#0b1020]">
            <img src={storyverseImg} alt="StoryVerse and AI app projects built in the ₹999 Full Stack AI Bootcamp" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080c18] to-transparent p-4 pt-12">
              <span className="font-display block text-lg font-extrabold text-amber-300">Full Stack AI Bootcamp — ₹999</span>
              <span className="block text-xs text-white/75">Live classes + recordings + source code bundle →</span>
            </span>
          </a>
        </div>
      </section>
    </main>
    <footer className="px-4 py-7 text-center text-sm text-white/50">© CodeBitByBit • Free AI Bootcamp</footer>
  </div>;
}
