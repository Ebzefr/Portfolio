"use client";

import Script from "next/script";
import { useEffect } from "react";
import { site } from "@/data/site";

type GoatCounter = { count?: (v: { path: string; title: string; event: true }) => void };

/* Cookie-free visitor counts, plus an event for each outbound link and CV download. */
export default function Analytics() {
  useEffect(() => {
    if (!site.goatcounter) return;
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element)) return;
      const a = e.target.closest<HTMLAnchorElement>("a[href]");
      if (!a) return;
      const outbound = /^https?:$/.test(a.protocol) && a.host !== window.location.host;
      let path = "";
      if (a.hasAttribute("download")) path = "download-cv";
      else if (a.protocol === "mailto:") path = "email";
      else if (outbound) path = `outbound-${a.host}${a.pathname}`;
      if (!path) return;
      const gc = (window as unknown as { goatcounter?: GoatCounter }).goatcounter;
      gc?.count?.({ path, title: path, event: true });
    };
    // auxclick covers middle-click "open in new tab"
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);

  if (!site.goatcounter) return null;
  return (
    <Script
      src="https://gc.zgo.at/count.js"
      data-goatcounter={`https://${site.goatcounter}.goatcounter.com/count`}
      strategy="afterInteractive"
    />
  );
}
