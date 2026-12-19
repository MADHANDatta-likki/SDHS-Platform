import { useState } from 'react';

import { usePublicItem, usePublicList, type PublicProgram, type PublicProgramDetail } from '../api';
import { REGISTER_URL } from '../content';
import { icons } from '../icons';
import { Link } from '../router';
import { Lightbox, PageHeader } from '../ui';

const fmt = (iso: string) => new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
const when = (p: PublicProgram) => (p.endDate !== p.startDate ? `${fmt(p.startDate)} – ${fmt(p.endDate)}` : fmt(p.startDate));
const people = (n: number) => `${n.toLocaleString('en-IN')} ${n === 1 ? 'volunteer' : 'volunteers'}`;

function Meta({ p }: { p: PublicProgram }) {
  return (
    <p className="program-meta">
      <span>{when(p)}</span>
      {p.city && <span>{icons.pin} {p.city}</span>}
      {p.volunteersServed > 0 && <b>{people(p.volunteersServed)} served</b>}
    </p>
  );
}

function List() {
  const programs = usePublicList<PublicProgram>('/programs');
  return (
    <>
      <PageHeader label="Our work" title="Programs we have served" text="Service programs carried out by SDHS volunteers, with the number of volunteers who took part." />
      <section className="section">
        <div className="wrap">
          {programs === null && <p className="muted" role="status">Loading programs…</p>}
          {programs?.length === 0 && <div className="empty"><p>Program stories will appear here soon.</p></div>}
          <ul className="programs">
            {programs?.map((p) => (
              <li key={p.id}>
                <Link to={`/programs?id=${encodeURIComponent(p.id)}`} aria-label={`${p.title}: view details and photos`}>
                  {p.imageUrl && <img src={p.imageUrl} alt="" loading="lazy" />}
                  <div>
                    <h2>{p.title}</h2>
                    <Meta p={p} />
                    {p.description && <p className="muted clamp">{p.description}</p>}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function Detail({ id }: { id: string }) {
  const program = usePublicItem<PublicProgramDetail>(`/programs/${encodeURIComponent(id)}`);
  const [open, setOpen] = useState<number | null>(null);
  if (program === null) return <section className="section"><div className="wrap"><p className="muted" role="status">Loading…</p></div></section>;
  if (program === 'missing') {
    return <section className="section"><div className="wrap"><div className="empty"><p>This program is not available.</p><Link className="link" to="/programs">See all programs</Link></div></div></section>;
  }
  return (
    <>
      <PageHeader label="Our work" title={program.title} text={when(program) + (program.city ? ` · ${program.city}` : '')} />
      <section className="section">
        <div className="wrap narrow-lg">
          <Link className="link" to="/programs">← All programs</Link>
          {program.volunteersServed > 0 && (
            <p className="stat"><b>{program.volunteersServed.toLocaleString('en-IN')}</b><span>{program.volunteersServed === 1 ? 'volunteer' : 'volunteers'} served</span></p>
          )}
          {program.imageUrl && <img className="program-cover" src={program.imageUrl} alt="" />}
          {program.description && <p className="program-text">{program.description}</p>}
          {program.photos.length > 0 && (
            <>
              <h2 className="program-photos-title">Photos</h2>
              <div className="gallery">
                {program.photos.map((p, i) => (
                  <button key={p.id} onClick={() => setOpen(i)} aria-label={`Open photo ${i + 1} of ${program.photos.length}`}>
                    <img src={p.thumbUrl} alt={`${program.title}, photo ${i + 1}`} loading="lazy" width={p.width} height={p.height} />
                  </button>
                ))}
              </div>
              <Lightbox photos={program.photos} index={open} onChange={setOpen} />
            </>
          )}
          <p><a className="btn btn-primary" href={REGISTER_URL}>Volunteer with SDHS</a></p>
        </div>
      </section>
    </>
  );
}

export default function Programs() {
  const id = new URLSearchParams(location.search).get('id');
  return id ? <Detail id={id} /> : <List />;
}
