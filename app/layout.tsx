import type { Metadata, Viewport } from "next";
import { Elsie_Swash_Caps, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import FrozenBackground from "@/components/FrozenBackground";
import MagneticTargets from "@/components/MagneticTargets";
import SeasonProvider, {
  SEASON_BOOT_SCRIPT,
} from "@/components/SeasonProvider";
import LanguageProvider, {
  LANG_BOOT_SCRIPT,
} from "@/components/LanguageProvider";

const elsieSwash = Elsie_Swash_Caps({
  variable: "--font-elsie-swash",
  weight: ["400", "900"],
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WI-Safe: Cross-Platform Network Security & Intelligence",
  description:
    "WI-Safe is a cross-platform consumer network security and intelligence platform designed to continuously observe, measure, analyze, remember, assess, and protect network connections.",
  authors: [{ name: "WI-Safe" }],
  openGraph: {
    title: "WI-Safe: Cross-Platform Network Security & Intelligence",
    description:
      "Continuously observe, measure, analyze, remember, assess, and protect consumer network connections across Android and iOS.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "WI-Safe: Cross-Platform Network Security & Intelligence",
    description:
      "Continuously observe, measure, analyze, remember, assess, and protect consumer network connections.",
  },
};

export const viewport: Viewport = {
  themeColor: "#060e1c",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      translate="no"
      className={`${plusJakarta.variable} ${elsieSwash.variable} ${plusJakarta.className} h-full antialiased notranslate`}
      suppressHydrationWarning
    >
      <head>
        <meta name="google" content="notranslate" />
        {/* Run synchronously before hydration to apply the user's stored
            season + language — avoids a flash of the default values. */}
        <script dangerouslySetInnerHTML={{ __html: SEASON_BOOT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT_SCRIPT }} />
      </head>
      <body
        className={`${plusJakarta.className} min-h-full flex flex-col`}
        suppressHydrationWarning
      >
        <LanguageProvider>
          <SeasonProvider>
            <FrozenBackground />
            {children}
            <CustomCursor />
            <MagneticTargets />
          </SeasonProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
