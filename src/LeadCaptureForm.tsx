import React, { useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { track } from "./tracking";

const LEADS_API = "https://lms.tavrostudio.com/api/public/leads";
const FUNNEL_TRACK_API = "https://lms.tavrostudio.com/api/public/funnel-track";

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

interface LeadCaptureFormProps {
  productId?: string;
  productType?: "course" | "webinar";
  interest?: string;
  kind?: "free-course" | "opt-in" | "webinar-registration" | "checkout-initiated";
  content?: string;
  funnelEvent?: string;
  source: string;
  checkoutUrl?: string;
  checkoutValue?: number;
  requirePhone?: boolean;
  prefillRazorpay?: boolean;
  submitLabel: string;
  title?: string;
  className?: string;
  onSuccess?: () => void;
}

function buildCheckoutUrl(baseUrl: string, fullName: string, email: string, phone: string, prefill: boolean): string {
  if (!prefill) return baseUrl;
  const url = new URL(baseUrl);
  if (email) url.searchParams.set("email", email);
  if (phone) url.searchParams.set("phone", phone);
  if (fullName) {
    url.searchParams.set("name", fullName);
    url.searchParams.set("full_name", fullName);
  }
  return url.toString();
}

export default function LeadCaptureForm({
  productId,
  productType = "course",
  interest,
  kind = "opt-in",
  content,
  funnelEvent,
  source,
  checkoutUrl,
  checkoutValue,
  requirePhone = true,
  prefillRazorpay = false,
  submitLabel,
  title,
  className = "",
  onSuccess,
}: LeadCaptureFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const eventId = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const fbc = getCookie("_fbc");
      const fbp = getCookie("_fbp");
      const trimmedName = fullName.trim();
      const trimmedEmail = email.trim();
      const trimmedPhone = phone.trim();

      const payload = {
        fullName: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone || undefined,
        ...(productId ? { productId } : {}),
        productType,
        ...(interest ? { interest } : {}),
        kind,
        ...(content ? { content } : {}),
        source,
        landingPage: window.location.href,
        consentMarketing,
        eventId,
        ...(fbc ? { fbc } : {}),
        ...(fbp ? { fbp } : {}),
      };

      let response = await fetch(LEADS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (response.status === 400 && kind === "checkout-initiated") {
        response = await fetch(LEADS_API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...payload, kind: "opt-in" }),
        });
      }
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.statusMessage || "We couldn’t submit your details. Please try again.");
      }

      const intentTag = checkoutUrl ? "purchase_initiated" : "free_bootcamp";
      fetch(FUNNEL_TRACK_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          email: trimmedEmail,
          name: trimmedName,
          phone: trimmedPhone || undefined,
          event: funnelEvent || (checkoutUrl ? "purchase_initiated" : "free_bootcamp_signup"),
          slug: productId || interest || source,
          meta: { intent: intentTag, source, content, checkoutValue, landingPage: window.location.href },
        }),
      }).catch(() => {});

      track(
        "registration_form_submit",
        {
          product_id: productId || interest || "unspecified",
          intent: intentTag,
          source,
          ...(checkoutValue ? { value: checkoutValue, currency: "INR" } : {}),
        },
        eventId,
      );
      if (checkoutUrl) {
        const targetUrl = buildCheckoutUrl(
          checkoutUrl,
          trimmedName,
          trimmedEmail,
          trimmedPhone,
          prefillRazorpay,
        );
        track("lead_checkout_redirect", {
          product_id: productId,
          intent: "purchase_initiated",
          link_url: targetUrl,
          value: checkoutValue,
          currency: "INR",
        });
        window.location.assign(targetUrl);
        return;
      }
      setSuccess(true);
      onSuccess?.();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Submission failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (success) {
    return <div role="status" className={`rounded-2xl border border-emerald-300 bg-emerald-50 p-5 text-left text-slate-900 ${className}`}>
      <p className="font-extrabold text-emerald-800">You’re registered.</p>
      <p className="mt-1 text-sm leading-6 text-slate-600">A confirmation email has been requested for {email}. Check your inbox and spam folder.</p>
    </div>;
  }

  return <form onSubmit={submit} className={`rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 text-left text-[var(--ink)] shadow-lg sm:p-6 ${className}`}>
    {title && <div className="mb-4"><h3 className="font-display text-xl font-extrabold text-[var(--ink)]">{title}</h3><p className="mt-1 text-sm leading-5 text-[var(--muted)]">{checkoutUrl ? "Enter your details to continue to secure checkout. Your course access will be linked to this email." : "We’ll send your free workshop access link to your email."}</p></div>}
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="grid gap-1 text-sm font-semibold text-[var(--ink)]">Full name<input required autoComplete="name" placeholder="Your full name" value={fullName} onChange={e => setFullName(e.target.value)} className="min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 font-normal text-[var(--ink)] placeholder:text-slate-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200" /></label>
      <label className="grid gap-1 text-sm font-semibold text-[var(--ink)]">Email<input required type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 font-normal text-[var(--ink)] placeholder:text-slate-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200" /></label>
      <label className="grid gap-1 text-sm font-semibold text-[var(--ink)] sm:col-span-2">Mobile number {!requirePhone && <span className="font-normal text-[var(--muted)]">(optional)</span>}<input required={requirePhone} type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit WhatsApp / mobile number" value={phone} onChange={e => setPhone(e.target.value)} className="min-h-11 w-full rounded-lg border border-[var(--line)] bg-white px-3 font-normal text-[var(--ink)] placeholder:text-slate-400 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200" /></label>
    </div>
    <label className="mt-3 flex items-start gap-2 text-xs leading-5 text-[var(--muted)]"><input type="checkbox" checked={consentMarketing} onChange={e => setConsentMarketing(e.target.checked)} className="mt-1" /><span>I agree to receive optional course and workshop updates. Required course emails are separate.</span></label>
    {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <button disabled={busy} type="submit" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-orange-700 disabled:cursor-wait disabled:opacity-70">{busy ? <><LoaderCircle size={17} className="animate-spin" />Submitting…</> : <>{submitLabel}<ArrowRight size={17} /></>}</button>
    <p className="mt-3 text-xs leading-5 text-[var(--muted)]">Your details are sent to CodeBitByBit’s course server to process this request.</p>
  </form>;
}
