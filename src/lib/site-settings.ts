// The site's own settings. Shipsite manages no lib/site-config.json here, so
// the analytics ids supplied for ncharacter.online are stored once, here.
// No gtm and no cloudflare key is configured for this site, so those vendors
// stay unconfigured and their tags are never appended.
export const siteSettings = {
  analyticsTags: {
    ga4: "G-T2731FX3W5",
    plausible: {
      src: "https://plausible.shipsolo.io/js/script.js",
      domain: "ncharacter.online",
    },
  },
} as const;

export type SiteSettings = typeof siteSettings;
