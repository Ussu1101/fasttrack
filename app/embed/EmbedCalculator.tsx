"use client";

import React, { useMemo, useState } from "react";

const PROTOCOLS = [
  { id: "12-12", label: "12:12", fastingHours: 12 },
  { id: "14-10", label: "14:10", fastingHours: 14 },
  { id: "16-8", label: "16:8", fastingHours: 16 },
  { id: "18-6", label: "18:6", fastingHours: 18 },
  { id: "20-4", label: "20:4", fastingHours: 20 },
  { id: "omad", label: "OMAD (23:1)", fastingHours: 23 },
];

function formatTime(totalMinutes: number): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const hours24 = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  const suffix = hours24 >= 12 ? "PM" : "AM";
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;
  return `${hours12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function EmbedCalculator() {
  const [protocolId, setProtocolId] = useState("16-8");
  const [lastMeal, setLastMeal] = useState("20:00");

  const result = useMemo(() => {
    const protocol = PROTOCOLS.find((p) => p.id === protocolId) ?? PROTOCOLS[2];
    const [h, m] = lastMeal.split(":").map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return null;
    const start = h * 60 + m;
    const opens = start + protocol.fastingHours * 60;
    const closes = opens + (24 - protocol.fastingHours) * 60;
    return {
      label: protocol.label,
      fastingHours: protocol.fastingHours,
      eatingHours: 24 - protocol.fastingHours,
      opensNextDay: opens >= 1440,
      opens: formatTime(opens),
      closes: formatTime(closes),
    };
  }, [protocolId, lastMeal]);

  return (
    <section className="max-w-xl mx-auto px-4 py-6 w-full">
      <h1 className="text-2xl font-bold mb-2">Intermittent Fasting Calculator</h1>
      <p className="mb-4">
        Pick a protocol and the time your last meal ended. Your eating window
        opens after the fasting hours and closes when the eating hours end.
      </p>
      <label className="block mb-3">
        <span className="block font-semibold mb-1">Protocol</span>
        <select
          className="w-full border rounded px-3 py-2"
          value={protocolId}
          onChange={(e) => setProtocolId(e.target.value)}
        >
          {PROTOCOLS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block mb-4">
        <span className="block font-semibold mb-1">Last meal ended at</span>
        <input
          type="time"
          className="w-full border rounded px-3 py-2"
          value={lastMeal}
          onChange={(e) => setLastMeal(e.target.value)}
        />
      </label>
      {result && (
        <div className="border rounded p-4 mb-4" aria-live="polite">
          <p className="mb-1">
            <strong>{result.label}:</strong> fast {result.fastingHours} hours,
            eat within {result.eatingHours} hours.
          </p>
          <p className="mb-1">
            Eating window opens: <strong>{result.opens}</strong>
            {result.opensNextDay ? " (next day)" : ""}
          </p>
          <p>
            Eating window closes: <strong>{result.closes}</strong>
          </p>
        </div>
      )}
      <p className="text-sm mb-2">
        Meal-timing planner only — not medical advice. See the{" "}
        <a className="underline" href="https://fasttrackfastingcalculator.com/medical-disclaimer">
          medical disclaimer
        </a>
        .
      </p>
      <p className="text-sm">
        Powered by{" "}
        <a className="underline font-semibold" href="https://fasttrackfastingcalculator.com/">
          FastTrack Intermittent Fasting Calculator
        </a>
      </p>
    </section>
  );
}
