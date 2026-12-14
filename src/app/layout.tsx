import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import type { ReactNode } from "react";

import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kionguyen.vercel.app"),
  title: "Kio Nguyen - AI & Full-stack Engineer",
  description:
    "AI & full-stack engineer: LLM apps, AI agents and document AI, plus 8 years building TypeScript platforms for logistics, fintech, healthcare and aviation. Get in touch with me to know more.",
  openGraph: {
    title: "Kio Nguyen - AI & Full-stack Engineer",
    description:
      "AI & full-stack engineer: LLM apps, AI agents and document AI, plus 8 years building TypeScript platforms for logistics, fintech, healthcare and aviation. Get in touch with me to know more.",
    url: "https://kionguyen.vercel.app",
    siteName: "Kio Nguyen",
    images: [{ url: "/img/kio-portfolio-circle.png" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kio Nguyen - AI & Full-stack Engineer",
    description:
      "AI & full-stack engineer: LLM apps, AI agents and document AI, plus 8 years building TypeScript platforms for logistics, fintech, healthcare and aviation. Get in touch with me to know more.",
    images: ["/img/kio-portfolio-circle.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://kionguyen.vercel.app" },
};

const RootLayout = ({ children }: { children: ReactNode }) => {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
};

export default RootLayout;
