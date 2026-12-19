import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import "./reset.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import FloatingChat from "@/components/FloatingChat/FloatingChat";
import { Rubik } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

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
    default: "ABC Дизайн – Архитектурно и BIM (БИМ) проектиране с Revit (Ревит) във Варна",
    template: "%s | ABC Дизайн",
  },

  description:
    "Проектантско бюро ABC Дизайн във Варна (арх. Веселин Василев) – архитектурно и BIM (БИМ) проектиране с Revit (Ревит), жилищни сгради, консултации и обучения.",

  alternates: {
    canonical: "./",
  },

  keywords: [
    "Revit",
    "Ревит",
    "BIM",
    "БИМ",
    "Варна",
    "арх. Веселин Василев",
    "ABC Дизайн",
    "архитектурно проектиране Варна",
    "обучения по Revit Варна",
    "BIM консултации",
    "AutoCAD",
    "Bexel Manager",
    "Navisworks",
  ],

  openGraph: {
    type: "website",
    siteName: "ABC Дизайн",
    title: "ABC Дизайн – Архитектурно и BIM (БИМ) проектиране с Revit (Ревит) във Варна",
    description:
      "Проектантско бюро във Варна (арх. Веселин Василев), специализирано в жилищна архитектура, BIM (БИМ) проектиране и обучения по Revit (Ревит).",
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
        <Header />
        <main>{children}</main>
        <FloatingChat />
        <Footer />
      </body>
    </html>
  );
}
