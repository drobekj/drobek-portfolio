import type { Metadata } from "next";
import "./vizitka.css";
import { VizitkaLanguageProvider } from "./switches";

export const metadata: Metadata = {
  title: { absolute: "Jaroslav Drobek – Matematika · Vývoj · Hudba" },
  description: "Kdo jsem, až skončí kódování… Nové nápady · Nové technologie · Nové příležitosti.",
  openGraph: {
    title: "Jaroslav Drobek – Matematika · Vývoj · Hudba",
    description: "Kdo jsem, až skončí kódování…",
    type: "website", locale: "cs_CZ",
  },
  icons: { icon: "/vizitka-assets/icon.svg" },
  robots: { index: false, follow: false },
};
export default function VizitkaLayout({ children }: { children: React.ReactNode }) {
  return <section className="vz" lang="cs"><VizitkaLanguageProvider><div className="vz-shell">{children}</div></VizitkaLanguageProvider></section>;
}
