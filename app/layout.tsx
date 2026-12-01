import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav, Corner } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WipPopup } from "@/components/WipPopup";


const SITE = "https://guillaumetrapet.com";
const DESC = "Guillaume Trapet, full-stack developer. Business web applications: scheduling, time tracking, CRMs, legacy migrations. Available now, in France, remote or abroad.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Guillaume TRAPET · Full-Stack Developer", template: "%s · Guillaume TRAPET" },
  description: DESC,
  openGraph: { type: "website", url: SITE, title: "Guillaume TRAPET · Full-Stack Developer", description: DESC, images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "Guillaume TRAPET · Full-Stack Developer", description: DESC, images: ["/og.png"] },
  icons: { icon: "/favicon.svg" },
};
export const viewport: Viewport = { themeColor: "#efe5d6" };

// Applies the saved theme before the page paints, to avoid a flash of the wrong theme.
const themeScript = `try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <Providers>
          <Nav />
          <Corner />
          {children}
          <Footer />
          <WipPopup />
        </Providers>
      </body>
    </html>
  );
}
