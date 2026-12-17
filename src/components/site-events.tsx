"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

import { sessionEntranceExtras, track } from "@/lib/shipsite-events";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;
const MAX_SOURCE_LENGTH = 64;

/**
 * Fires page_view once per page entrance through the shared helper
 * src/lib/shipsite-events.ts. Renders nothing; mounted once from the root
 * layout (src/app/layout.tsx, owned by the analytics-loader task).
 */
export default function SiteEvents() {
  const pathname = usePathname();
  const lastReportedPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || lastReportedPath.current === pathname) return;
    lastReportedPath.current = pathname;
    track("page_view", pageViewProps(pathname));
  }, [pathname]);

  return null;
}

function pageViewProps(path: string): Record<string, unknown> {
  const props: Record<string, unknown> = {};

  // An entrance opens a visit: the referrer is empty or another host, and
  // the page was not reloaded.
  const referrerHost = otherHostReferrer();
  const entrance =
    (!document.referrer || referrerHost !== undefined) && navigationType() !== "reload";
  if (!entrance) return props;

  props.entrance = true;
  if (referrerHost) props.referrer = referrerHost;

  const params = new URLSearchParams(window.location.search);
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) props[key] = value.slice(0, MAX_SOURCE_LENGTH);
  }

  for (const [key, value] of Object.entries(sessionEntranceExtras(path))) {
    props[key] = value;
  }

  return props;
}

function navigationType(): string | undefined {
  try {
    const [entry] = performance.getEntriesByType("navigation");
    return (entry as PerformanceNavigationTiming | undefined)?.type;
  } catch {
    return undefined;
  }
}

function otherHostReferrer(): string | undefined {
  try {
    if (!document.referrer) return undefined;
    const host = new URL(document.referrer).hostname;
    return host !== window.location.hostname ? host : undefined;
  } catch {
    return undefined;
  }
}
