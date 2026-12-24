import type { Metadata } from "next";
import Vizitka from "../page";

// This is the same business card, with deliberately minimal sharing metadata.
// The normal /vizitka URL retains the full professional sharing card.
export const metadata: Metadata = {
  title: { absolute: "J.D." },
  description: "",
  openGraph: {
    title: "J.D.",
    description: "",
    url: "https://drobek-portfolio.vercel.app/vizitka/jd",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "J.D.",
    description: "",
  },
};

export default function CompactSharePage() {
  return <Vizitka />;
}
