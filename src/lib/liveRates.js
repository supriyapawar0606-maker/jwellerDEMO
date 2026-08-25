// Live gold/silver rate fetching — uses the free, no-key, CORS-enabled
// gold-api.com endpoint (https://gold-api.com/docs), which returns global
// spot prices already converted to INR per troy ounce.
//
// IMPORTANT: Global spot prices run noticeably below what Indian jewellers
// actually quote per gram, because local rates bake in import duty, GST
// and dealer margin. LOCAL_PREMIUM approximates that gap — recalibrate it
// against your own showroom board so the displayed numbers line up with
// what you actually charge.
const OUNCE_TO_GRAM = 31.1034768;
export const LOCAL_PREMIUM = 1.12; // ~12% over spot — adjust to match your city's rates

const API_BASE = "https://api.gold-api.com";

async function fetchSpotINR(symbol) {
  const res = await fetch(`${API_BASE}/price/${symbol}/INR`);
  if (!res.ok) throw new Error(`gold-api.com request failed for ${symbol} (${res.status})`);
  return res.json();
}

const round = (n) => Math.round(n);
const buildTiers = (perGram) => ({
  "1g": round(perGram),
  "10g": round(perGram * 10),
  "100g": round(perGram * 100),
  "1kg": round(perGram * 1000),
});

export async function fetchLiveRates() {
  const [goldRes, silverRes] = await Promise.all([
    fetchSpotINR("XAU"),
    fetchSpotINR("XAG"),
  ]);

  const gold24kPerGram = (goldRes.price / OUNCE_TO_GRAM) * LOCAL_PREMIUM;
  const silverPerGram = (silverRes.price / OUNCE_TO_GRAM) * LOCAL_PREMIUM;

  return {
    lastUpdated: new Date().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
    gold: [
      { purity: "24K", karat: "999", rates: buildTiers(gold24kPerGram) },
      { purity: "22K", karat: "916", rates: buildTiers(gold24kPerGram * (916 / 999)) },
      { purity: "18K", karat: "750", rates: buildTiers(gold24kPerGram * (750 / 999)) },
    ],
    silver: {
      purity: "999 Pure Silver",
      code: "999",
      rates: buildTiers(silverPerGram),
    },
    note: "Live rates are pulled from the global bullion spot market and converted to INR, with a local market premium applied to approximate showroom pricing. Actual rates may vary slightly — GST and making charges are extra.",
    isLive: true,
  };
}
