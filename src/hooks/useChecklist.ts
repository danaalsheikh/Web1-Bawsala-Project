import { useState, useEffect } from "react";
import {
  getChecklist,
  updateChecklistItem,
} from "../services/documentService";

import type { ChecklistItem } from "../types/document";

export function useChecklist() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  async function loadChecklist() {
    setLoading(true);
    setError("");

    try {
      const data = await getChecklist();
      setChecklist(data);
    } catch {
      setError("تعذر تحميل قائمة التحقق");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadChecklist();
  }, []);

  async function toggleItem(id: string, completed: boolean) {
    setUpdating(true);
    setError("");

    try {
      const updatedItem = await updateChecklistItem(id, completed);

      setChecklist((previous) =>
        previous.map((item) =>
          item.id === id ? updatedItem : item
        )
      );
    } catch {
      setError("تعذر تحديث قائمة التحقق");
    } finally {
      setUpdating(false);
    }
  }

  return {
    checklist,
    loading,
    error,
    updating,
    toggleItem,
    reload: loadChecklist,
  };
}