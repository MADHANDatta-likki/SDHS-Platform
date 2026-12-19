import { useEffect, useState } from 'react';

import { API_URL } from './content';

export type PublicEvent = { id: string; title: string; description: string; startDate: string; endDate: string; city: string; imageUrl: string | null };
export type PublicProgram = { id: string; title: string; description: string; startDate: string; endDate: string; city: string; imageUrl: string | null; volunteersServed: number };
export type PublicProgramDetail = PublicProgram & { photos: PublicPhoto[] };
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

/** One public item; null while loading, 'missing' when it is not public (or the API is down). */
export function usePublicItem<T>(path: string | null): T | null | 'missing' {
  const [data, setData] = useState<T | null | 'missing'>(null);
  useEffect(() => {
    if (!path) return;
    setData(null);
    const controller = new AbortController();
    fetch(`${API_URL}${path}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : 'missing'))
      .then((item) => setData(item))
      .catch((error) => { if (error.name !== 'AbortError') setData('missing'); });
    return () => controller.abort();
  }, [path]);
  return data;
}
