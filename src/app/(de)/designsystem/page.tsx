import type { Metadata } from "next";
import { DesignSystem } from "@/features/design-system/design-system";

export const metadata: Metadata = {
  title: "Designsystem | FORMÉ",
  description: "Interne Übersicht der Gestaltungsbausteine.",
  robots: { index: false },
};

export default function DesignSystemPage() {
  return <DesignSystem />;
}
