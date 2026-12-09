import { useEffect } from "react";
import { siteConfig } from "@/lib/site-config";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export function ManualAd() {
  const slot = siteConfig.adSlot;

  useEffect(() => {
    if (!slot) return;
    const ads = (window.adsbygoogle = window.adsbygoogle || []);
    ads.push({});
  }, [slot]);

  if (!slot) return null;

  return (
    <aside aria-label="Advertisement" className="mx-auto w-full max-w-3xl px-4 py-6">
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={siteConfig.adClient}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}