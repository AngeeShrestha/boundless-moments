import { useState, useEffect, useMemo } from 'react';
import { API } from '../config';
import defaults from './portfolioItems';

// Loads the saved portfolio text from the backend and merges it over the defaults.
// If the backend is offline, the default text is shown, so the page is never empty.
export default function usePortfolio() {
  const [overrides, setOverrides] = useState({});

  useEffect(() => {
    fetch(`${API}/api/portfolio`)
      .then(res => res.json())
      .then(data => {
        if (data && typeof data === 'object' && !Array.isArray(data)) setOverrides(data);
      })
      .catch(() => console.warn("Backend unavailable, using default portfolio text"));
  }, []);

  const projects = useMemo(
    () =>
      defaults.map(d => {
        const saved = overrides[d.key] || {};
        return {
          ...d,
          title: saved.title || d.title,
          description: saved.description || d.description,
          edited: Boolean(overrides[d.key]),
        };
      }),
    [overrides]
  );

  return { projects, overrides, setOverrides };
}
