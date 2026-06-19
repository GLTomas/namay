export type AnalyticsRole = "tenant" | "landlord";
export type AnalyticsSource = "hero" | "validation";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function getGaMeasurementId(): string | undefined {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || id.includes("XXXXXXXXXX")) return undefined;
  return id;
}

export function trackPageView(): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_title: document.title,
    page_location: window.location.href,
  });
}

export function trackRoleSelect(
  role: AnalyticsRole,
  source: AnalyticsSource
): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "role_select", { role, source });
}

export function trackSignupSubmit(
  role: AnalyticsRole,
  source: AnalyticsSource
): void {
  if (typeof window === "undefined" || !window.gtag) return;
  window.gtag("event", "signup_submit", { role, source });
}
