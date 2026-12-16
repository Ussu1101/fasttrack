import type { Metadata } from "next";
import { EmbedCalculator } from "./EmbedCalculator";

export const metadata: Metadata = {
  title: "Embed the FastTrack Intermittent Fasting Calculator",
  description:
    "Embeddable FastTrack intermittent fasting calculator: pick 12:12, 14:10, 16:8, 18:6, 20:4 or OMAD and see your eating window.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function EmbedPage() {
  return <EmbedCalculator />;
}
