import React, { useCallback, useEffect, useState } from 'react';

const KEYS_STORAGE = 'connectivity3_quiz_keys_v1';
const DEFAULT_QUIZ_KEYS = ['1', '2', '3', '4'];

function normalizeKey(value) {
  const raw = String(value || '').trim();
  if (!raw) return '';
  return raw.length === 1 ? raw.toLowerCase() : raw;
}

export function loadQuizKeys() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEYS_STORAGE) || 'null');
    if (Array.isArray(parsed) && parsed.length === 4) {
      const cleaned = parsed.map(normalizeKey);
      if (cleaned.every((key) => key) && new Set(cleaned).size === 4) return cleaned;
    }
  } catch { /* Storage can be disabled. */ }
  return [...DEFAULT_QUIZ_KEYS];
}

function persistQuizKeys(keys) {
  try {
    localStorage.setItem(KEYS_STORAGE, JSON.stringify(keys));
  } catch { /* Storage can be disabled. */ }
}

export function useQuizKeys() {
  const [keys, setKeys] = useState(loadQuizKeys);

  useEffect(() => {
    persistQuizKeys(keys);
  }, [keys]);

  const updateKey = useCallback((index, rawValue) => {
    const nextKey = normalizeKey(rawValue);
    setKeys((prev) => {
      const next = [...prev];
      if (!nextKey) {
        next[index] = '';
        return next;
      }
      const duplicateIndex = next.findIndex((key, i) => i !== index && key === nextKey);
      if (duplicateIndex >= 0) {
        // Swap so the four shortcuts always stay distinct.
        next[duplicateIndex] = next[index];
      }
      next[index] = nextKey;
      return next;
    });
  }, []);

  const resetKeys = useCallback(() => setKeys([...DEFAULT_QUIZ_KEYS]), []);

  return { keys, updateKey, resetKeys };
}

// Returns the option index (0..3) whose shortcut matches this keydown, or -1.
export function matchOptionKey(event, keys) {
  if (!event || event.ctrlKey || event.metaKey || event.altKey) return -1;
  const target = event.target;
  if (target) {
    const tag = target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable) return -1;
  }
  if (typeof event.key !== 'string' || event.key.length !== 1) return -1;
  const pressed = event.key.toLowerCase();
  // Option keys are stored lowercase single chars; bindings like 'A' work too.
  return keys.findIndex((key) => key && key.toLowerCase() === pressed);
}

export { DEFAULT_QUIZ_KEYS };
