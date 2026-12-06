"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

/** Local draft of a settings section: tracks dirty state and fakes a save round-trip. */
export function useTabForm<T>(
  initial: T,
  onDirtyChange: (dirty: boolean) => void,
  persist: (value: T) => void,
) {
  const [saved, setSaved] = useState(initial);
  const [draft, setDraft] = useState(initial);
  const [saving, setSaving] = useState(false);
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  useEffect(() => {
    onDirtyChange(dirty);
  }, [dirty, onDirtyChange]);
  useEffect(() => () => onDirtyChange(false), [onDirtyChange]);

  const save = async (message = "Settings saved") => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 450)); // CONFIRM: API call once the backend exists
    persist(draft);
    setSaved(draft);
    setSaving(false);
    toast.success(message);
  };

  return {
    draft,
    set: (patch: Partial<T>) => setDraft((d) => ({ ...d, ...patch })),
    setDraft,
    dirty,
    saving,
    save,
    reset: () => setDraft(saved),
  };
}
