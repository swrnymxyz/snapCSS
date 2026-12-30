import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://snapcss.swrnym.xyz"),
  title: "SnapCSS — UI Screenshot to Clean HTML, CSS & Tailwind",
  description:
    "Turn any UI screenshot into clean, semantic, editable HTML/CSS or Tailwind code with instant live preview and iterative refinement.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SnapCSS — UI Screenshot to Clean HTML, CSS & Tailwind",
    description:
      "Minimal utility for turning UI screenshots into clean, editable HTML, CSS, and Tailwind components.",
    url: "https://snapcss.swrnym.xyz",
    siteName: "SnapCSS",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "SnapCSS — UI Screenshot to Clean HTML, CSS & Tailwind",
    description:
      "Turn any UI screenshot into clean, editable HTML, CSS, and Tailwind components.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#f7f5ee] text-[#1a1a1a] antialiased selection:bg-[#7656ee]/15 selection:text-[#1a1a1a]">
        {children}
      </body>
    </html>
  );
}
