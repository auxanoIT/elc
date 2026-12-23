"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const DEFAULT_PROPERTY_ID = "6b2bc07dfa351344424ae33d";
const DEFAULT_WIDGET_ID = "1kahefqq8";

export function TawkWidget() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  const propertyId =
    process.env.NEXT_PUBLIC_TAWK_PROPERTY_ID || DEFAULT_PROPERTY_ID;
  const widgetId =
    process.env.NEXT_PUBLIC_TAWK_WIDGET_ID || DEFAULT_WIDGET_ID;

  if (!propertyId || !widgetId) return null;

  return (
    <Script
      id="tawk-to-widget"
      src={`https://embed.tawk.to/${propertyId}/${widgetId}`}
      strategy="lazyOnload"
    />
  );
}
