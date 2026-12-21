import type { Metadata, Viewport } from "next";
import { PageTransitionProvider } from "@/components/PageTransitionProvider";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "soh okano — Work",
  description: "Selected work by soh okano.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "soh okano — Work",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <PageTransitionProvider>
          <SiteHeader />
          {children}
        </PageTransitionProvider>
      </body>
    </html>
  );
}
