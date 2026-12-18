import type { Metadata, Viewport } from "next";
import { storeSchema } from "@/controllers/shop.controller";
import { introScript } from "@/lib/intro-script";
import { shop } from "@/models/shop.model";
import { Announcer } from "@/views/layout/Announcer";
import { Cursor } from "@/views/layout/Cursor";
import { Footer } from "@/views/layout/Footer";
import { Header } from "@/views/layout/Header";
import { Loader } from "@/views/layout/Loader";
import { MenuDrawer } from "@/views/layout/MenuDrawer";
import { QuickView } from "@/views/product/QuickView";
import { Search } from "@/views/layout/Search";
import { SmoothScroll } from "@/views/layout/SmoothScroll";
import { Tray } from "@/views/layout/Tray";
import { WhatsAppButton } from "@/views/layout/WhatsAppButton";
import { fontVariables } from "./fonts";
import "./globals.css";

const site = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: `${shop.name} | 1 gram gold jewellery in Erode`, template: `%s | ${shop.name}` },
  description: "1 gram gold harams, chokers, jhumkas, bangles and bridal sets at Matha Fancy, P S Park, Erode. Open all 7 days, 9.30 AM to 10.00 PM.",
  // A client preview with stand-in photographs: keep it out of search until launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#0e0305", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fontVariables} antialiased`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <a href="#main" className="btn btn-gold facet fixed left-4 top-4 z-[90] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">{children}</main>
        <Footer />
        <Tray />
        <Search />
        <MenuDrawer />
        <QuickView />
        <WhatsAppButton />
        <Announcer />
        <Cursor />
        <Loader />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(storeSchema()).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
