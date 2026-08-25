// Demo gold/silver rates. Replace with a live API call later —
// see src/pages/TodaysRates.jsx for the integration point.

const rates = {
  lastUpdated: "07 August 2026, 10:30 AM",
  gold: [
    { purity: "24K", karat: "999", rates: { "1g": 9980, "10g": 99800, "100g": 998000, "1kg": 9980000 } },
    { purity: "22K", karat: "916", rates: { "1g": 9150, "10g": 91500, "100g": 915000, "1kg": 9150000 } },
    { purity: "18K", karat: "750", rates: { "1g": 7490, "10g": 74900, "100g": 749000, "1kg": 7490000 } },
  ],
  silver: {
    purity: "999 Pure Silver",
    code: "999",
    rates: { "1g": 125, "10g": 1250, "100g": 12500, "1kg": 125000 },
  },
  note: "Demo rates — actual showroom rates may vary. GST and making charges are extra.",
};

export default rates;
