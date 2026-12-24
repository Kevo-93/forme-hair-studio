import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/layout/site-shell";
import { SITE_URL } from "@/lib/metadata";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(SITE_URL) };

export const viewport: Viewport = {
  themeColor: "#303030",
  // Die Seite ist nur hell gestaltet. "only light" bittet Browser,
  // sie im Dunkelmodus nicht zwangsweise umzufärben.
  colorScheme: "only light",
};

export default function GermanLayout({ children }: { children: ReactNode }) {
  return <SiteShell locale="de">{children}</SiteShell>;
}
