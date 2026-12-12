import { useState, useEffect } from "react";
import { getCountry } from "../services/countriesService";
import type { Country } from "../types/country";

export function useCanada() {
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCanada() {
    setLoading(true);
    setError("");

    try {
      const data = await getCountry("canada");
      setCountry(data);
    } catch {
      setError("تعذر تحميل معلومات كندا");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCanada();
  }, []);

  return {
    country,
    loading,
    error,
    reload: loadCanada,
  };
}