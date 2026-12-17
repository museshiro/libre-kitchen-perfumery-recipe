import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Libre-inspired kitchen perfume, one 20.0g bottle (not YSL's formula). Weigh cosmetic-grade oils on a 0.1g scale. Oils 3.0g = 15%: Top: lavender 0.3g, mandarin 0.3g, blackcurrant 0.2g, petitgrain 0.2g. Heart: lavender 0.4g, orange blossom 0.6g, jasmine 0.3g. Base: musk 0.3g, vanilla 0.2g, cedar 0.1g, ambergris 0.1g. Perfumer's alcohol 17.0g. Total 3.0+17.0=20.0g. Tare a clean spray bottle; add base, then heart, then top (lavender bridges both), then alcohol. Cap, label with the date, shake 20 seconds. Rest dark 7 days, shake daily. Done when it opens lavender-orange blossom, not raw alcohol, drying to vanilla-musk. Before wearing, patch test: one spray inside elbow, wait 24 hours; do not use if red, itchy or burning.`;

try {
  mkdirSync("/output", { recursive: true });
} catch {}

writeFileSync("/output/entry.txt", entry, "utf8");
