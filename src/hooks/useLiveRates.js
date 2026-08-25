import { useCallback, useEffect, useRef, useState } from "react";
import staticRates from "../data/rates";
import { fetchLiveRates } from "../lib/liveRates";

const REFRESH_MS = 60_000;

// Fetches live gold/silver rates on mount, refreshes every 60s, and falls
// back to the static demo rates in src/data/rates.js if the API call fails
// (offline, network blocked, etc.) so the site never shows a broken state.
export default function useLiveRates() {
  const [rates, setRates] = useState(staticRates);
  const [status, setStatus] = useState("loading"); // "loading" | "live" | "fallback"
  const timerRef = useRef(null);

  const load = useCallback(async () => {
    try {
      const live = await fetchLiveRates();
      setRates(live);
      setStatus("live");
    } catch {
      setRates((prev) => (prev.isLive ? prev : staticRates));
      setStatus("fallback");
    }
  }, []);

  useEffect(() => {
    load();
    timerRef.current = setInterval(load, REFRESH_MS);
    return () => clearInterval(timerRef.current);
  }, [load]);

  return { rates, status, refresh: load };
}
