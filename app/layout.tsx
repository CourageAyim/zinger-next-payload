import React from "react";
import SiteLayout from "../src/components/layout/SiteLayout";
import Providers from "../src/components/Providers";
import "../src/index.css";

export const metadata = {
  title: "Zinger Systems — Migration Preview",
  description: "App Router scaffold for Next.js migration",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground">
        <Providers>
          <SiteLayout>{children}</SiteLayout>
        </Providers>
      </body>
    </html>
  );
}
