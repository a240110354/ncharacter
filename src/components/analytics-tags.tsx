"use client";

import { useEffect } from "react";

import { siteSettings } from "@/lib/site-settings";

type GtagWindow = Window & {
  dataLayer: unknown[];
  gtag: (...args: unknown[]) => void;
};

// Renders nothing. On the production build only, this appends every
// configured analytics tag to document.head. The vendors' bootstrap is
// ordinary code in this effect, never script text, and every URL here is a
// vendor URL or comes from siteSettings.
export default function AnalyticsTags() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") {
      return;
    }

    const w = window as GtagWindow;
    const { analyticsTags } = siteSettings;

    if (analyticsTags.ga4) {
      w.dataLayer = w.dataLayer || [];
      w.gtag = function () {
        w.dataLayer.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", analyticsTags.ga4);

      const ga4Script = document.createElement("script");
      ga4Script.src = "https://www.googletagmanager.com/gtag/js?id=" + analyticsTags.ga4;
      ga4Script.async = true;
      document.head.appendChild(ga4Script);
    }

    if (analyticsTags.plausible) {
      const plausibleScript = document.createElement("script");
      plausibleScript.src = analyticsTags.plausible.src;
      plausibleScript.defer = true;
      plausibleScript.setAttribute("data-domain", analyticsTags.plausible.domain);
      document.head.appendChild(plausibleScript);
    }
  }, []);

  return null;
}
