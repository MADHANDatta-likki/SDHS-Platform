import { useMemo, useState } from 'react';

import type { PublicPhoto } from '../api';
import { PageHeader, Lightbox } from '../ui';

export default function Gallery({ photos, loading }: { photos: PublicPhoto[]; loading: boolean }) {
  const [filter, setFilter] = useState('All');
  const [open, setOpen] = useState<number | null>(null);
  const titles = useMemo(() => ['All', ...new Set(photos.map((p) => p.title))], [photos]);
  const shown = filter === 'All' ? photos : photos.filter((p) => p.title === filter);
  return (
    <>
      <PageHeader label="Moments of service" title="Gallery" text="Photos from SDHS programs, chosen by the SDHS office." />
      <section className="section">
        <div className="wrap">
          {loading && <p className="muted" role="status">Loading photos…</p>}
          {!loading && photos.length === 0 && <div className="empty"><p>Photos will appear here soon.</p></div>}
          {titles.length > 2 && (
            <div className="chips" role="group" aria-label="Filter by program">
              {titles.map((t) => <button key={t} aria-pressed={filter === t} onClick={() => setFilter(t)}>{t}</button>)}
            </div>
          )}
          <div className="gallery">
            {shown.map((p, i) => (
              <button key={p.id} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt ?? p.title}`}>
                <img src={p.thumbUrl} alt={p.alt ?? p.title} loading="lazy" width={p.width} height={p.height} />
                <span>{p.title}</span>
              </button>
            ))}
          </div>
        </div>
        <Lightbox photos={shown} index={open} onChange={setOpen} />
      </section>
    </>
  );
}
