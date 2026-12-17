import { useCallback, useEffect, useState } from 'react';

const KEYS_STORAGE = 'connectivity3_quiz_keys_v1';
const NAV_STORAGE = 'connectivity3_quiz_nav_keys_v1';
export const DEFAULT_QUIZ_KEYS = ['1', '2', '3', '4'];
export const DEFAULT_NAV_KEYS = { prev: 'ArrowLeft', next: 'ArrowRight' };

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

function loadNavKeys() {
  try {
    const parsed = JSON.parse(localStorage.getItem(NAV_STORAGE) || 'null');
    if (parsed && parsed.prev && parsed.next) {
      const prev = normalizeKey(parsed.prev);
      const next = normalizeKey(parsed.next);
      if (prev && next && prev !== next) return { prev, next };
    }
  } catch { /* Storage can be disabled. */ }
  return { ...DEFAULT_NAV_KEYS };
}

function persistQuizKeys(keys) {
  try {
    localStorage.setItem(KEYS_STORAGE, JSON.stringify(keys));
  } catch { /* Storage can be disabled. */ }
}

export function useQuizKeys() {
  const [keys, setKeys] = useState(loadQuizKeys);
  const [navKeys, setNavKeys] = useState(loadNavKeys);

  useEffect(() => {
    persistQuizKeys(keys);
  }, [keys]);

  useEffect(() => {
    try {
      localStorage.setItem(NAV_STORAGE, JSON.stringify(navKeys));
    } catch { /* Storage can be disabled. */ }
  }, [navKeys]);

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

  const updateNavKey = useCallback((which, rawValue) => {
    const nextKey = normalizeKey(rawValue);
    if (!nextKey) return;
    setNavKeys((prev) => {
      if (prev[which] === nextKey) return prev;
      const other = which === 'prev' ? 'next' : 'prev';
      const next = { ...prev, [which]: nextKey };
      if (next[other] === nextKey) next[other] = prev[which];
      return next;
    });
  }, []);

  const resetKeys = useCallback(() => {
    setKeys([...DEFAULT_QUIZ_KEYS]);
    setNavKeys({ ...DEFAULT_NAV_KEYS });
  }, []);

  return { keys, updateKey, resetKeys, navKeys, updateNavKey };
}

function isEditableTarget(target) {
  if (!target) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || Boolean(target.isContentEditable);
}

// Returns the option index (0..3) whose shortcut matches this keydown, or -1.
export function matchOptionKey(event, keys) {
  if (!event || event.ctrlKey || event.metaKey || event.altKey) return -1;
  if (isEditableTarget(event.target)) return -1;
  if (typeof event.key !== 'string' || event.key.length !== 1) return -1;
  const pressed = event.key.toLowerCase();
  // Option keys are stored lowercase single chars; bindings like 'A' work too.
  return keys.findIndex((key) => key && key.toLowerCase() === pressed);
}

// Returns 'prev' | 'next' | null for the bound navigation keys.
export function matchNavKey(event, navKeys) {
  if (!event || event.ctrlKey || event.metaKey || event.altKey) return null;
  if (isEditableTarget(event.target)) return null;
  if (typeof event.key !== 'string') return null;
  const pressed = event.key.toLowerCase();
  if (navKeys.prev && navKeys.prev.toLowerCase() === pressed) return 'prev';
  if (navKeys.next && navKeys.next.toLowerCase() === pressed) return 'next';
  return null;
}

export function formatKeyLabel(key) {
  if (!key) return '—';
  const map = {
    arrowleft: '←',
    arrowright: '→',
    arrowup: '↑',
    arrowdown: '↓',
    ' ': 'Space',
    enter: 'Enter',
    escape: 'Esc'
  };
  const lower = String(key).toLowerCase();
  if (map[lower]) return map[lower];
  return String(key).length === 1 ? String(key).toUpperCase() : String(key);
}
