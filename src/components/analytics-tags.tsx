"use client";

import { useEffect } from "react";

import { siteSettings } from "@/lib/site-settings";

type ClarityFn = ((...args: unknown[]) => void) & { q?: unknown[] };

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: ClarityFn;
};

/**
 * Renders nothing. On production builds only, appends one script tag per
 * configured vendor in siteSettings.analyticsTags to document.head. Each
 * vendor's bootstrap is ordinary code in this effect, never script text;
 * every URL in this file is a vendor URL or comes from the settings.
 */
export default function AnalyticsTags() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") return;

    const { ga4, clarity, plausible } = siteSettings.analyticsTags;
    const w = window as AnalyticsWindow;

    const appendScript = (
      url: string,
      attrs: Record<string, string>,
      useDefer: boolean,
    ) => {
      const el = document.createElement("script");
      el.src = url;
      if (useDefer) {
        el.defer = true;
      } else {
        el.async = true;
      }
      for (const [key, value] of Object.entries(attrs)) {
        el.setAttribute(key, value);
      }
      document.head.appendChild(el);
    };

    if (ga4) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = (...args: unknown[]) => {
        w.dataLayer?.push(args);
      };
      w.gtag("js", new Date());
      w.gtag("config", ga4);
      appendScript(`https://www.googletagmanager.com/gtag/js?id=${ga4}`, {}, false);
    }

    if (clarity) {
      if (!w.clarity) {
        const clarityFn = ((...args: unknown[]) => {
          (clarityFn.q = clarityFn.q || []).push(args);
        }) as ClarityFn;
        w.clarity = clarityFn;
      }
      appendScript(`https://www.clarity.ms/tag/${clarity}`, {}, false);
    }

    if (plausible) {
      appendScript(plausible.src, { "data-domain": plausible.domain }, true);
    }
  }, []);

  return null;
}
