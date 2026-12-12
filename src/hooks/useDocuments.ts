import { useState, useEffect } from "react";
import { getDocuments } from "../services/documentService";
import type { TravelDocument } from "../types/document";

export function useDocuments() {
  const [documents, setDocuments] = useState<TravelDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDocuments() {
    setLoading(true);
    setError("");

    try {
      const data = await getDocuments();
      setDocuments(data);
    } catch {
      setError("تعذر تحميل وثائق السفر");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDocuments();
  }, []);

  return {
    documents,
    loading,
    error,
    reload: loadDocuments,
  };
}