import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";
import "./reset.css";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import FloatingChat from "@/components/FloatingChat/FloatingChat";

config.autoAddCss = false;

export default function RootLayout({ children }) {
  return (
    <html lang="bg">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="true"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Rubik:ital,wght@0,300..900;1,300..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        {/* <FloatingChat /> */}
        <Footer />
      </body>
    </html>
  );
}
