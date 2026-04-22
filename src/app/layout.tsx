import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import type { ReactNode } from "react";

import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kionguyen.vercel.com"),
  title: "Kio Nguyen - Software Engineer",
  description:
    "I've been working on Software development for 5 years straight. Get in touch with me to know more.",
  openGraph: {
    title: "Kio Nguyen - Software Engineer",
    description:
      "I've been working on Software development for 5 years straight. Get in touch with me to know more.",
    url: "https://kionguyen.vercel.com",
    siteName: "Kio Nguyen",
    images: [{ url: "/titofCercle.png" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kio Nguyen - Software Engineer",
    description:
      "I've been working on Software development for 5 years straight. Get in touch with me to know more.",
    images: ["/titofCercle.png"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://kionguyen.vercel.com" },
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
