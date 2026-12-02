type DataLayerEvent = Record<string, unknown> & { event: string };

declare global {
  interface Window {
    dataLayer: unknown[];
    fbq?: (...args: unknown[]) => void;
  }
}

const META_STANDARD_EVENTS: Record<string, string> = {
  registration_form_click: "Lead",
  registration_form_submit: "Lead",
  lead_checkout_redirect: "InitiateCheckout",
  whatsapp_channel_click: "Lead",
  whatsapp_direct_message_click: "Lead",
  whatsapp_group_click: "Lead",
  qissa_pack_click: "InitiateCheckout",
  watch_free_workshop_click: "ViewContent",
  explore_paid_bootcamp_click: "ViewContent",
  youtube_workshop_play: "ViewContent",
  fullstack_bootcamp_checkout_click: "InitiateCheckout",
  ai_bootcamp_299_checkout_click: "InitiateCheckout",
};

export function track(event: string, params: Record<string, unknown> = {}, eventId?: string) {
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...(eventId ? { event_id: eventId } : {}), ...params } satisfies DataLayerEvent);

  if (typeof window.fbq === "function") {
    const standardEvent = META_STANDARD_EVENTS[event];
    const options = eventId ? { eventID: eventId } : undefined;
    if (standardEvent) {
      window.fbq("track", standardEvent, { event_name: event, ...params }, options);
    } else {
      window.fbq("trackCustom", event, params, options);
    }
  }
}

const rules: { match: (url: URL) => boolean; event: string; params?: Record<string, unknown> }[] = [
  { match: u => u.origin === location.origin && u.hash === "#watch-free-workshop", event: "watch_free_workshop_click", params: { content_name: "Free Odia AI Workshop" } },
  { match: u => u.origin === location.origin && u.hash === "#free-session", event: "watch_free_workshop_click", params: { content_name: "Free Odia AI Session" } },
  { match: u => u.origin === location.origin && u.pathname.replace(/\/+$/, "") === "/full-stack-ai-bootcamp", event: "explore_paid_bootcamp_click", params: { content_name: "Full Stack AI Bootcamp", value: 999, currency: "INR" } },
  { match: u => u.hostname === "forms.gle" || u.hostname === "docs.google.com", event: "registration_form_click" },
  { match: u => u.hostname.endsWith("whatsapp.com") && u.pathname.startsWith("/channel"), event: "whatsapp_channel_click" },
  { match: u => u.hostname === "wa.me", event: "whatsapp_direct_message_click" },
  { match: u => u.hostname.endsWith("facebook.com"), event: "facebook_page_click" },
  { match: u => u.hostname === "chat.whatsapp.com", event: "whatsapp_group_click" },
  { match: u => u.hostname === "rzp.io" && u.pathname.includes("gi2dk7aW"), event: "fullstack_bootcamp_checkout_click", params: { value: 999, currency: "INR" } },
  { match: u => (u.hostname === "rzp.io" && (u.pathname.includes("R7lixWwg") || u.pathname.includes("hQEm45q3"))) || (u.hostname === "pages.razorpay.com" && u.pathname.includes("pl_U5wUSi9LhtianG")), event: "ai_bootcamp_299_checkout_click", params: { content_name: "Build an Android App with AI in Odia", value: 299, currency: "INR" } },
  { match: u => u.origin === location.origin && u.hash === "#full-programme", event: "course_offer_click", params: { course: "full_stack_ai_bootcamp", price: 999 } },
  { match: u => u.hostname === "rzp.io" || u.hostname.endsWith("razorpay.com"), event: "razorpay_checkout_click" },
];

export function initTracking() {
  let pageViewed = false;
  const emitPageView = () => {
    if (pageViewed) return;
    pageViewed = true;
    if (location.pathname.replace(/\/+$/, "") === "/free-odia-ai-bootcamp/watch") {
      track("bootcamp_watch_page_view", { page_path: location.pathname });
    }
  };
  emitPageView();
  window.addEventListener("pageshow", emitPageView);
  const offer = document.querySelector('[data-track-area="watch_course_offer"]');
  if (offer && "IntersectionObserver" in window) {
    let seen = false;
    const observer = new IntersectionObserver(entries => {
      if (!seen && entries.some(entry => entry.isIntersecting)) {
        seen = true;
        track("course_offer_visible", { course: "full_stack_ai_bootcamp", price: 999 });
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(offer);
  }
  document.addEventListener(
    "click",
    e => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      let url: URL;
      try {
        url = new URL(a.href);
      } catch {
        return;
      }
      const rule = rules.find(r => r.match(url));
      if (url.origin === location.origin && !rule) return;
      const section = a.closest("section, header, footer, [data-track-area]");
      track(rule?.event ?? "outbound_click", {
        link_url: a.href,
        link_text: (a.textContent || a.getAttribute("aria-label") || "").trim().slice(0, 100),
        link_area: section?.getAttribute("data-track-area") || section?.tagName.toLowerCase() || "page",
        ...rule?.params,
      });
    },
    { capture: true }
  );
}
