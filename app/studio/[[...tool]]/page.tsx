import type { Metadata } from "next";
import { metadata as studioMetadata, viewport } from "next-sanity/studio";
import StudioClient from "./StudioClient";

export const dynamic = "force-dynamic";
export { viewport };
export const metadata: Metadata = {
  ...studioMetadata,
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function StudioPage() {
  return <StudioClient />;
}
