import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import "./reset.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import FloatingChat from "@/components/FloatingChat/FloatingChat";
import { Rubik } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "@/components/GoogleAnalytics/GoogleAnalytics";

const rubik = Rubik({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

config.autoAddCss = false;

export const metadata = {
  metadataBase: new URL("https://www.abcdesign.bg"),

  title: {
    default: "ABC Дизайн – Архитектурно и BIM (БИМ) проектиране с Revit (Ревит) | България и международно",
    template: "%s | ABC Дизайн",
  },

  description:
    "Архитектурно и BIM (БИМ) бюро ABC Дизайн (арх. Веселин Василев) – проектиране, BIM координация и обучения по Autodesk Revit (Ревит) в България и международно (базирани във Варна).",

  alternates: {
    canonical: "./",
  },

  keywords: [
    "Revit",
    "Ревит",
    "Autodesk Revit",
    "BIM",
    "БИМ",
    "Architectural Design",
    "Архитектурно проектиране",
    "BIM Modeling",
    "БИМ моделиране",
    "BIM Coordination",
    "BIM координация",
    "Clash Detection",
    "BIM Consulting",
    "BIM консултации и внедряване",
    "Revit Training",
    "Обучения по Revit",
    "Revit Families",
    "Dynamo",
    "Building Energy Modeling",
    "BEM",
    "AutoCAD",
    "Bexel Manager",
    "Navisworks",
    "Autodesk Construction Cloud",
    "арх. Веселин Василев",
    "ABC Дизайн",
    "Варна",
    "България",
  ],

  openGraph: {
    type: "website",
    siteName: "ABC Дизайн",
    title: "ABC Дизайн – Архитектурно и BIM (БИМ) проектиране с Revit (Ревит) | България и международно",
    description:
      "Архитектурно и BIM бюро ABC Дизайн (арх. Веселин Василев) – проектиране, BIM (БИМ) координация, консултации и обучения по Revit (Ревит) в България и чужбина.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    locale: "bg_BG",
  },

  twitter: {
    card: "summary_large_image",
    images: ["/images/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="bg">
      <body className={rubik.className}>
        <Analytics />
        <GoogleAnalytics />
        <Header />
        <main>{children}</main>
        <FloatingChat />
        <Footer />
      </body>
    </html>
  );
}
