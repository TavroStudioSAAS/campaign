import React from "react";
import logo from "./assets/img/codebitbybit-logo.png";
import storyverseImg from "./assets/img/storyverse-screens.jpg";
import mentorImg from "./assets/img/mentor.webp";
import nexoImg from "./assets/img/nexoplayer.webp";
import kathaaImg from "./assets/img/kathaa.webp";
import nexoLogo from "./assets/img/nexoplayer-logo.webp";
import kathaaLogo from "./assets/img/kathaa-logo.webp";
import { ArrowRight, ArrowUpRight, Check, MessageCircle, Sparkles } from "lucide-react";
import { BOOTCAMP_PATH, FULLSTACK_PATH, PAID_BOOTCAMP_PATH } from "./routes";

const CHANNEL = "https://whatsapp.com/channel/0029VbDnzsqHrDZpCa9z473T";
const projects = [
  { name: "NexoPlayer", desc: "Audio, books and media in one app.", img: nexoImg, logo: nexoLogo, href: "https://nexoplayer.chandrakantabehera.dev/" },
  { name: "Kathaa.app", desc: "Stories and history in an audio experience.", img: kathaaImg, logo: kathaaLogo, href: "https://kathaa.app/" },
];

export default function HomePage() {
  return <div data-safe-area-inset-root className="min-h-screen overflow-x-clip bg-[#0b1020] text-white" style={{ paddingTop: "var(--safe-area-inset-top)" }}>
    <header className="sticky z-40 border-b border-white/10 bg-[#0b1020]/95 backdrop-blur" style={{ top: "var(--safe-area-inset-top)" }}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a href="/" className="flex items-center gap-2"><img src={logo} alt="CodeBitByBit" className="h-9 w-9 rounded-xl" /><span className="font-display text-lg font-extrabold">CodeBitByBit</span></a>
        <a href={BOOTCAMP_PATH} className="rounded-full bg-amber-300 px-4 py-2.5 text-sm font-extrabold text-[#211500]">Get free access</a>
      </div>
    </header>

    <main>
      <section className="hero-bg">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-extrabold text-emerald-300"><Sparkles size={14} /> FREE ODIA AI BOOTCAMP</span>
            <h1 className="font-display mt-5 text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold leading-[1.02]">Have an idea?<br /><span className="text-amber-300">Build it with AI.</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">A free, beginner-friendly AI bootcamp in Odia and English. Learn step by step to turn your idea into an app, website, game, voice or video project.</p>
            <ul className="mt-6 grid gap-2 text-sm text-white/85 sm:grid-cols-2">{["No coding experience needed", "Start with a phone", "Practical AI tools", "Guided, step-by-step learning"].map(x => <li key={x} className="flex items-center gap-2"><Check size={17} className="text-emerald-300" />{x}</li>)}</ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={BOOTCAMP_PATH} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-6 py-4 font-extrabold shadow-lg">Join the free bootcamp <ArrowRight size={18} /></a>
              <a href={CHANNEL} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-4 font-bold"><MessageCircle size={18} /> Join WhatsApp</a>
            </div>
            <p className="mt-3 text-xs text-white/55">Free to join. Start with the short form; WhatsApp is optional for updates.</p>
          </div>
          <a href={BOOTCAMP_PATH} className="group relative block overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#11182b] shadow-2xl"><img src={storyverseImg} alt="StoryVerse app project screens: browse, book details, cart, checkout and reader" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-[1.02]" /><span className="absolute left-4 top-4 rounded-full bg-[#0b1020]/85 px-3 py-1.5 text-xs font-extrabold text-amber-300">FREE SESSION PROJECT PREVIEW</span><span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080c18] to-transparent p-5 pt-16"><span className="font-display block text-xl font-extrabold">See how an app comes together with AI</span><span className="mt-1 block text-sm text-white/70">StoryVerse project screens • start with the free session →</span></span></a>
        </div>
      </section>

      <section className="bg-[var(--surface)] px-4 py-14 text-[var(--ink)] sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center"><p className="text-xs font-extrabold uppercase tracking-widest text-orange-700">Learn by making</p><h2 className="font-display mt-3 text-3xl font-extrabold sm:text-4xl">Practical AI, made approachable</h2><p className="mt-3 leading-7 text-[var(--muted)]">Explore AI tools for apps, websites, games, voice, music and video. You do not need to buy anything to join this free learning community.</p></div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">{[["01", "Start with an idea", "Describe what you want to make in everyday language."], ["02", "Learn the AI tools", "See how to ask, improve and guide AI one step at a time."], ["03", "Make your first project", "Follow practical examples and keep learning with the community."]].map(([n, title, desc]) => <article key={n} className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-6"><span className="font-display text-3xl font-extrabold text-orange-600">{n}</span><h3 className="font-display mt-3 text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-[var(--muted)]">{desc}</p></article>)}</div>
          <a href="https://chandrakantabehera.dev/" target="_blank" rel="noopener" className="mt-8 flex flex-col items-center gap-4 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 text-center transition hover:shadow-lg sm:flex-row sm:text-left"><img src={mentorImg} alt="Chandrakanta Behera, mentor" loading="lazy" className="h-20 w-20 rounded-2xl object-cover" /><div className="flex-1"><p className="text-xs font-extrabold uppercase tracking-widest text-orange-700">Your guide</p><h3 className="font-display mt-1 text-xl font-extrabold">Learn with mentor Chandrakanta Behera</h3><p className="mt-1 text-sm text-[var(--muted)]">See the mentor profile and projects before you join.</p></div><ArrowUpRight size={20} /></a>
          <div className="mt-12 grid gap-5 md:grid-cols-2">{projects.map(p => <a key={p.name} href={p.href} target="_blank" rel="noopener" className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--card)]"><img src={p.img} alt={`${p.name} project example`} loading="lazy" className="aspect-[16/9] w-full object-cover transition group-hover:scale-[1.02]" /><div className="flex items-center justify-between p-5"><div className="flex items-center gap-3"><img src={p.logo} alt="" loading="lazy" className="h-12 w-12 rounded-xl object-cover ring-1 ring-black/10" /><div><h3 className="font-display text-xl font-extrabold">{p.name}</h3><p className="mt-1 text-sm text-[var(--muted)]">{p.desc}</p></div></div><ArrowUpRight size={19} /></div></a>)}</div>
          <div className="mt-12 rounded-[1.6rem] bg-[#11182b] p-7 text-center text-white sm:p-10"><h2 className="font-display text-3xl font-extrabold">Ready to take your first step?</h2><p className="mx-auto mt-3 max-w-xl text-white/70">Watch the free AI session, then use the short signup form to join. WhatsApp updates are optional.</p><div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><a href={BOOTCAMP_PATH} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-6 py-3.5 font-extrabold">Open the free bootcamp <ArrowRight size={17} /></a><a href={CHANNEL} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#18a34a] px-6 py-3.5 font-extrabold"><MessageCircle size={17} /> WhatsApp channel</a></div></div>
        </div>
      </section>
    </main>
    <footer className="bg-[#080c18] px-4 py-7 text-center text-sm text-white/55"><a href={BOOTCAMP_PATH} className="text-white/70">Free bootcamp</a><span className="px-3">·</span><a href={PAID_BOOTCAMP_PATH} className="text-amber-300">₹299 guided bootcamp</a><span className="px-3">·</span><a href={FULLSTACK_PATH} className="text-white/70">Full Stack programme</a></footer>
  </div>;
}
