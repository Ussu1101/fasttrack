import React from "react";
import { Hero } from "@/components/home/Hero";
import { Calculator } from "@/components/calculator/Calculator";
import { ProtocolGrid } from "@/components/protocol-cards/ProtocolGrid";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FastingScience } from "@/components/home/FastingScience";
import { ActionableTips } from "@/components/home/ActionableTips";
import { SafetyNotice } from "@/components/home/SafetyNotice";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCta } from "@/components/home/FinalCta";
import { getSiteUrl } from "@/lib/config/site";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "FastTrack — Free Intermittent Fasting Calculator & Schedule Planner" },
  description:
    "Free, private intermittent fasting calculator. Calculate personalized 16:8, 14:10, 18:6, 20:4, OMAD, and 5:2 fasting schedules without an account.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const siteUrl = getSiteUrl();

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    "name": "FastTrack Fasting Calculator",
    "url": siteUrl,
    "description":
      "Free, private intermittent fasting calculator. Calculate personalized 16:8, 14:10, 18:6, 20:4, OMAD, and 5:2 fasting schedules without an account.",
    "inLanguage": "en-US",
    "publisher": {
      "@type": "Person",
      "name": "Muhammad Usama",
      "url": `${siteUrl}/about`,
    },
  };

  return (
    <div className="flex flex-col w-full pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      {/* 1. Hero Section with Circadian showcase */}
      <Hero />

      {/* 2. Main Fasting Calculator & Real-Time Dashboard */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12 py-8 sm:py-12 w-full">
        <Calculator initialProtocolId="16-8" initialLastMealTime="20:00" />
      </section>

      {/* 3. Fasting Protocols Matrix */}
      <ProtocolGrid />

      {/* 4. How It Works Step-by-Step */}
      <HowItWorks />

      {/* Worked example, method and limits */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full">
        <h2 className="text-2xl font-bold mb-4">Worked example: how the calculator builds your schedule</h2>
        <p className="mb-3">Say your last meal ends at <strong>8:00 PM</strong> and you pick the <strong>16:8</strong> protocol. The calculator adds the 16 fasting hours to your last-meal time: 8:00 PM + 16 hours = <strong>12:00 PM the next day</strong>, when your 8-hour eating window opens. It closes again at 8:00 PM (12:00 PM + 8 hours), and the cycle repeats daily. Every protocol works the same way — eating window = 24 hours minus fasting hours, anchored to the last-meal time you enter.</p>
        <p className="mb-3"><strong>Method:</strong> the schedule is simple clock arithmetic, not a medical model. Optional inputs (age, weight, activity) only adjust the guidance text; they never change the fasting window itself.</p>
        <p><strong>Limits:</strong> this tool plans meal timing only. It does not estimate weight loss, blood sugar, or ketone levels, and it is not medical advice. If you are pregnant, under 18, have diabetes, or take medication affected by food timing, talk to a clinician before fasting — see our <a className="underline" href="/medical-disclaimer">medical disclaimer</a>.</p>
      </section>

      {/* 5. Fasting Education & Cellular Biology */}
      <FastingScience />

      {/* 6. Practical Everyday Tips */}
      <ActionableTips />

      {/* 7. Clinical Safety & Medical Notice */}
      <SafetyNotice />

      {/* 8. Frequently Asked Questions */}
      <FaqSection />

      {/* Embed and cite */}
      <section id="embed" className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full">
      <h2 className="text-2xl font-bold mb-4">Embed this calculator or cite FastTrack</h2>
      <p className="mb-3">Writing about intermittent fasting? You can embed the free FastTrack calculator on your own page — it plans meal timing only and needs no account. Copy this snippet into your page:</p>
      <pre className="overflow-x-auto border rounded p-4 mb-3 text-sm">{`<iframe src="https://fasttrackfastingcalculator.com/embed" width="100%" height="640" style="border:0" title="FastTrack Intermittent Fasting Calculator" loading="lazy"></iframe>`}</pre>
      <p className="mb-3">Please keep a visible credit link to the source next to the embed, for example: <a className="underline" href="https://fasttrackfastingcalculator.com/">FastTrack Intermittent Fasting Calculator</a>.</p>
      <p>Citing a schedule instead? Use: FastTrack Intermittent Fasting Calculator — https://fasttrackfastingcalculator.com/ (accessed with the date you viewed it).</p>
    </section>
    {/* 9. Final Call to Action */}
    <FinalCta />
    </div>
  );
}
