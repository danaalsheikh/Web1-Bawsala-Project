import { useState, useEffect } from "react";

import {
  getCrossings,
  getCrossingTips,
} from "../services/crossingsService";

import type {
  Crossing,
  CrossingTip,
} from "../types/crossing";

export function useCrossings() {
  const [crossings, setCrossings] = useState<Crossing[]>([]);
  const [tips, setTips] = useState<CrossingTip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCrossings() {
    setLoading(true);
    setError("");

    try {
      const crossingsData = await getCrossings();
      const tipsData = await getCrossingTips();

      setCrossings(crossingsData);
      setTips(tipsData);
    } catch {
      setError("تعذر تحميل معلومات المعابر");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCrossings();
  }, []);

  return {
    crossings,
    tips,
    loading,
    error,
    reload: loadCrossings,
  };
}