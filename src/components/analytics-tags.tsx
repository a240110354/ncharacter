"use client";

import { useEffect } from "react";

import { siteSettings } from "@/lib/site-settings";

// Optional members: `window` carries neither, and required members made
// `window as GtagWindow` a TS2352 conversion error (the types did not
// sufficiently overlap), which broke the build.
type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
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
      // The GA4 bootstrap: one queue on window, gtag pushing each call's
      // arguments into it, then the loader script. The locals hold the exact
      // array reference gtag.js reads later, and keep the optional window
      // members from ever being read as undefined.
      const dataLayer = w.dataLayer || [];
      w.dataLayer = dataLayer;
      const gtag: (...args: unknown[]) => void = function () {
        dataLayer.push(arguments);
      };
      w.gtag = gtag;
      gtag("js", new Date());
      gtag("config", analyticsTags.ga4);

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
