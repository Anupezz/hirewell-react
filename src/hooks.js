import { useState, useEffect, useCallback } from 'react';

// State that persists in localStorage and survives refreshes.
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : initial; } catch { return initial; }
  });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} }, [key, value]);
  return [value, setValue];
}

// Minimal hash router: returns the current page name and a navigate function.
export function useHash() {
  const read = () => location.hash.replace('#/', '') || 'catalog';
  const [page, setPage] = useState(read);
  useEffect(() => {
    const on = () => setPage(read());
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  const go = useCallback(p => { location.hash = '#/' + p; }, []);
  return [page, go];
}
