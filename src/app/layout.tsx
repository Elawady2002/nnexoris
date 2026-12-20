import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono-tech",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "N NEXORIS | نيكسوريس — شركة تقنية وأتمتة سعودية",
  description:
    "نبني الأنظمة، نربط البيانات، ونؤتمت العمليات التشغيلية ومحطات الوقود للمنشآت في المملكة العربية السعودية.",
  icons: {
    icon: "/brand/favicon-192.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      data-theme="dark"
      className={`${ibmPlexMono.variable} scroll-smooth antialiased`}
    >
      <head>
        <link
          rel="preload"
          href="/fonts/thmanyah/thmanyah-sans-Regular.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/thmanyah/thmanyah-sans-Bold.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[var(--canvas)] text-[var(--fg)] font-sans selection:bg-blue-500/30 selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
