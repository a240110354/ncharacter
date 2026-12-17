export type PlausibleTag = {
  src: string;
  domain: string;
};

export type AnalyticsTags = {
  ga4?: string;
  clarity?: string;
  plausible?: PlausibleTag;
};

// This site's analytics ids, stored in the site's own settings.
// No gtm or cloudflare token is configured for this site.
export const siteSettings: { analyticsTags: AnalyticsTags } = {
  analyticsTags: {
    ga4: "G-T2731FX3W5",
    clarity: "zta6xxw3j3",
    plausible: {
      src: "https://plausible.shipsolo.io/js/script.js",
      domain: "ncharacter.online",
    },
  },
};
