"use client";

import { useEffect } from "react";
import Script from "next/script";

const GA_MEASUREMENT_ID = "G-QE76C44W2W";

export default function GoogleAnalytics() {
  useEffect(() => {
    const handleClick = (e) => {
      const link = e.target?.closest?.('a[href^="tel:"], a[href^="mailto:"]');
      if (!link) return;

      const href = link.getAttribute("href") || "";
      if (/^tel:/i.test(href)) {
        window.gtag?.("event", "contact_phone_click", {
          phone_number: href.replace(/^tel:/i, ""),
          page_path: window.location.pathname,
        });
      } else if (/^mailto:/i.test(href)) {
        window.gtag?.("event", "contact_email_click", {
          email: href.replace(/^mailto:/i, ""),
          page_path: window.location.pathname,
        });
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GA_MEASUREMENT_ID}');
        `}
      </Script>
    </>
  );
}
