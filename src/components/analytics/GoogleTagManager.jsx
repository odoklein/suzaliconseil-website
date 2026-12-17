"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const GTM_ID = "GTM-5VMHTCD7";

// Tag Google Tag Manager sur toutes les pages publiques. Les espaces
// /admin et /portal ne sont pas mesurés (pages privées).
export default function GoogleTagManager() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/portal")) {
    return null;
  }

  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
window.dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
      </Script>
      <Script
        id="gtm-src"
        src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        strategy="afterInteractive"
      />
    </>
  );
}
