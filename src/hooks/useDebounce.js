import { useState, useEffect } from "react";

/**
 * Returns a debounced copy of `value` — only updates after `delay` ms of silence.
 * Wrap live search input values in this to avoid filtering on every keystroke.
 */
export const useDebounce = (value, delay = 300) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);

  return debounced;
};
