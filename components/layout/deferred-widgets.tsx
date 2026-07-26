"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const LiveNotification = dynamic(
  () => import("@/components/ui/live-notification"),
  { ssr: false },
);

const WhatsAppFloat = dynamic(
  () => import("@/components/ui/whatsapp-float"),
  { ssr: false },
);

export default function DeferredWidgets() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setReady(true), {
        timeout: 2500,
      });

      return () => window.cancelIdleCallback(id);
    }

    const id = setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  if (!ready) return null;

  return (
    <>
      <WhatsAppFloat />
      <LiveNotification />
    </>
  );
}
