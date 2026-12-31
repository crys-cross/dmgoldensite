import {
  JetBrains_Mono,
  Montserrat,
  Noto_Sans_SC,
  Noto_Sans_TC,
  Noto_Serif_SC,
  Noto_Serif_TC,
  Playfair_Display,
} from "next/font/google";
import type { ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";
import { localeInfo, type Locale } from "@/i18n/config";
import { motionScript } from "@/lib/motion-script";
import "../../app/globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
});
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin", "vietnamese"], weight: ["400", "500", "700"] });

// CJK faces: Google serves these in unicode-range slices, so a page only downloads the glyphs it renders.
const notoSerifSC = Noto_Serif_SC({ variable: "--font-noto-serif-sc", weight: ["600", "700", "900"], preload: false });
const notoSansSC = Noto_Sans_SC({ variable: "--font-noto-sans-sc", weight: ["400", "500", "700"], preload: false });
const notoSerifTC = Noto_Serif_TC({ variable: "--font-noto-serif-tc", weight: ["600", "700", "900"], preload: false });
const notoSansTC = Noto_Sans_TC({ variable: "--font-noto-sans-tc", weight: ["400", "500", "700"], preload: false });

const cjkFonts: Partial<Record<Locale, string>> = {
  "zh-CN": `${notoSerifSC.variable} ${notoSansSC.variable}`,
  "zh-TW": `${notoSerifTC.variable} ${notoSansTC.variable}`,
};

export function RootDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={localeInfo[locale].htmlLang}
      suppressHydrationWarning // motionScript may add data-motion before hydration
      className={`${playfair.variable} ${montserrat.variable} ${jetbrains.variable} ${cjkFonts[locale] ?? ""}`}
    >
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: motionScript }} />
        {children}
        <Toaster theme="dark" position="bottom-center" />
      </body>
    </html>
  );
}
