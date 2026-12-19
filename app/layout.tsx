import type { Metadata } from 'react';
import type { ReactNode } from 'react';

export const metadata: Metadata = {
  title: 'Character portrait generator for writers',
  description: 'A portrait generator for writers: turn lines from your manuscript into a visual reference you can work from.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          background: '#fafaf7',
          color: '#1f2430',
          fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
          lineHeight: 1.6,
        }}
      >
        {children}
      </body>
    </html>
  );
}
