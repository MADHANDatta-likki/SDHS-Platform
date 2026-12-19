import { useEffect, useState } from 'react';

import { API_URL } from './content';

export type PublicEvent = { id: string; title: string; description: string; startDate: string; endDate: string; city: string; imageUrl: string | null };
export type PublicPhoto = { id: string; title: string; alt?: string; width: number; height: number; url: string; thumbUrl: string };

/** Loads a public list; null while loading, [] when the API is down so the page still renders. */
export function usePublicList<T>(path: string): T[] | null {
  const [data, setData] = useState<T[] | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}${path}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : []))
      .then((rows) => setData(Array.isArray(rows) ? rows : []))
      .catch((error) => { if (error.name !== 'AbortError') setData([]); });
    return () => controller.abort();
  }, [path]);
  return data;
}
