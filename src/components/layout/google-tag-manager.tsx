import Script from "next/script";
import { allowIndexing } from "@/lib/site-config";

/**
 * The owner's Google Tag Manager container (added 2026-12-21). It runs Google
 * Analytics, which the privacy notice describes. Set NEXT_PUBLIC_GTM_ID to use
 * another container. It only loads on the indexed production site, so preview
 * and local builds don't send visits to Google Analytics.
 */
export const gtmId = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "GTM-THG8TSBX";

/** Google's standard Tag Manager snippet, loaded after the page is interactive. */
export function GoogleTagManager() {
  if (!allowIndexing || !/^GTM-[A-Z0-9]+$/.test(gtmId)) return null;
  return (
    <>
      <Script id="gtm-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.dataLayer.push({"gtm.start":new Date().getTime(),event:"gtm.js"});`}
      </Script>
      <Script
        id="gtm"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtm.js?id=${gtmId}`}
      />
    </>
  );
}
