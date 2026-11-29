import React, { useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";
import { track } from "./tracking";

const LEADS_API = "https://lms.tavrostudio.com/api/public/leads";

interface LeadCaptureFormProps {
  productId?: string;
  productType?: "course" | "webinar";
  interest?: string;
  source: string;
  checkoutUrl?: string;
  checkoutValue?: number;
  submitLabel: string;
  title?: string;
  className?: string;
}

export default function LeadCaptureForm({
  productId,
  productType = "course",
  interest,
  source,
  checkoutUrl,
  checkoutValue,
  submitLabel,
  title,
  className = "",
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
      const response = await fetch(LEADS_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          ...(productId ? { productId } : {}),
          productType,
          ...(interest ? { interest } : {}),
          kind: "opt-in",
          source,
          landingPage: window.location.href,
          consentMarketing,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.statusMessage || "We couldn’t submit your details. Please try again.");
      }
      track("registration_form_submit", { product_id: productId || interest || "unspecified", source });
      if (checkoutUrl) {
        track("lead_checkout_redirect", { product_id: productId, link_url: checkoutUrl, value: checkoutValue, currency: "INR" });
        window.location.assign(checkoutUrl);
        return;
      }
      setSuccess(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Submission failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (success) {
    return <div role="status" className={`rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-5 text-left ${className}`}>
      <p className="font-extrabold text-emerald-700">You’re registered.</p>
      <p className="mt-1 text-sm leading-6 text-[var(--muted)]">A confirmation email has been requested for {email}. Check your inbox and spam folder.</p>
    </div>;
  }

  return <form onSubmit={submit} className={`rounded-2xl border border-[var(--line)] bg-[var(--card)] p-5 text-left ${className}`}>
    {title && <div className="mb-4"><h3 className="font-display text-xl font-extrabold text-[var(--ink)]">{title}</h3><p className="mt-1 text-sm leading-5 text-[var(--muted)]">{checkoutUrl ? "Submit your details first. Use the same email at Razorpay so your payment can be matched to your course access." : "We’ll send a confirmation to your email."}</p></div>}
    <div className="grid gap-3 sm:grid-cols-2">
      <label className="grid gap-1 text-sm font-semibold text-[var(--ink)]">Full name<input required autoComplete="name" value={fullName} onChange={e => setFullName(e.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-white px-3 font-normal outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200" /></label>
      <label className="grid gap-1 text-sm font-semibold text-[var(--ink)]">Email<input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-white px-3 font-normal outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200" /></label>
      <label className="grid gap-1 text-sm font-semibold text-[var(--ink)] sm:col-span-2">Phone <span className="font-normal text-[var(--muted)]">(optional)</span><input type="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} className="min-h-11 rounded-lg border border-[var(--line)] bg-white px-3 font-normal outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200" /></label>
    </div>
    <label className="mt-3 flex items-start gap-2 text-xs leading-5 text-[var(--muted)]"><input type="checkbox" checked={consentMarketing} onChange={e => setConsentMarketing(e.target.checked)} className="mt-1" /><span>I agree to receive optional course and workshop updates. Required course emails are separate.</span></label>
    {error && <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <button disabled={busy} type="submit" className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#ff6b1a] px-5 py-3.5 text-sm font-extrabold text-white transition hover:bg-orange-700 disabled:cursor-wait disabled:opacity-70">{busy ? <><LoaderCircle size={17} className="animate-spin" />Submitting…</> : <>{submitLabel}<ArrowRight size={17} /></>}</button>
    <p className="mt-3 text-xs leading-5 text-[var(--muted)]">Your details are sent to CodeBitByBit’s course server to process this request.</p>
  </form>;
}
