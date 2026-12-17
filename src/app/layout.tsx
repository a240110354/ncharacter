import type { Metadata } from "next";
import type { ReactNode } from "react";

import AnalyticsTags from "@/components/analytics-tags";
import SiteEvents from "@/components/site-events";

export const metadata: Metadata = {
  title: "ncharacter.online",
  description: "ncharacter.online",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
        <AnalyticsTags />
        <SiteEvents />
      </body>
    </html>
  );
}
