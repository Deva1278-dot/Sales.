import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SplashProvider } from "@/components/layout/SplashScreen";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { PromoBanners } from "@/components/layout/PromoBanners";
import { PopupBanner } from "@/components/layout/PopupBanner";
import { getSettings } from "@/lib/data";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
    title: { default: `${settings.business_name} | ${settings.tagline}`, template: `%s | ${settings.business_name}` },
    description: settings.footer_text,
    icons: { icon: settings.logo_url },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();

  return (
    <html lang="en" className="dark">
      <body className={`${poppins.variable} ${playfair.variable} font-sans`}>
        <ThemeProvider>
          <SplashProvider>
            <PromoBanners />
            <PopupBanner />
            <SiteChrome logoUrl={settings.logo_url} businessName={settings.business_name}>
              {children}
            </SiteChrome>
          </SplashProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
