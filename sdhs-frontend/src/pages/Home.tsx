import { useState } from 'react';

import type { PublicEvent, PublicPhoto } from '../api';
import { LOGIN_URL, REGISTER_URL, about, awards, hero, heroImage, pillars, services, stats, steps } from '../content';
import { Link } from '../router';
import { CtaBand, Head, Lightbox, Reveal } from '../ui';
import { icons } from '../icons';
import { EventRow } from './Events';

export default function Home({ events, photos }: { events: PublicEvent[] | null; photos: PublicPhoto[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const strip = photos.slice(0, 5);
  const words = hero.title.split(' ');
  const last = words.pop();
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src={heroImage.src} alt="" fetchPriority="high" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="eyebrow">{hero.label}</p>
            <h1>{words.join(' ')} <em>{last}</em></h1>
            <p className="motto">Service is our Religion</p>
            <p className="lead">{hero.text}</p>
            <div className="actions">
              <a className="btn btn-gold btn-lg" href={REGISTER_URL}>Join Us{icons.arrow}</a>
            </div>
          </div>
        </div>
      </section>

      <div className="ribbon">
        <ul className="wrap" aria-label="Our four pillars">{pillars.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>

      {awards.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Head label="Recognition" title="Awards & recognition" />
            <ul className="awards">
              {awards.map((a) => (
                <li key={a.title + (a.by ?? '')}>
                  <span className="ico" aria-hidden="true">{icons.award}</span>
                  {a.image && <img src={a.image} alt={a.by ? `${a.title}, ${a.by}` : a.title} loading="lazy" />}
                  <div>
                    {a.year && <span className="year">{a.year}</span>}
                    <h3>{a.title}</h3>
                    {a.by && <p>{a.by}</p>}
                    {a.note && <p className="muted">{a.note}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="numbers" aria-label="SDHS in numbers">
        <dl className="wrap numbers-row">
          {stats.map((s, i) => <div key={s.label}><span className="ico" aria-hidden="true">{i === 0 ? icons.building : icons.people}</span><dd>{s.value}</dd><dt>{s.label}</dt></div>)}
        </dl>
      </section>

      <section className="section tint">
        <div className="wrap index-grid">
          <div className="index-head">
            <p className="eyebrow">What we do</p>
            <h2>Four ways we serve</h2>
            <Link className="link" to="/about">About SDHS →</Link>
          </div>
          <ol className="index">
            {services.map((s, i) => (
              <li key={s.title}>
                <span className="ico" aria-hidden="true">{icons[s.icon as keyof typeof icons]}</span>
                <div><h3>{s.title}</h3><p>{s.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section pullquote">
        <Reveal>
          <div className="wrap narrow center">
            <div className="orn" aria-hidden="true" />
            <blockquote>
              <p>Service is our Religion.</p>
              <footer>{about.cards[0].text.replace('Service is our Religion. ', '')}</footer>
            </blockquote>
          </div>
        </Reveal>
      </section>

      <section className="section tint">
        <div className="wrap narrow-lg">
          <Head label="Join a program" title="Upcoming events" action={<Link className="link" to="/events">All events →</Link>} />
          {events === null && <p className="muted" role="status">Loading events…</p>}
          {events?.length === 0 && <div className="empty"><p>No public events are open right now.</p><a className="link" href={LOGIN_URL}>Volunteers can see every program after logging in</a></div>}
          <ul className="events">{events?.slice(0, 3).map((e) => <EventRow key={e.id} event={e} />)}</ul>
        </div>
      </section>

      {strip.length > 0 && (
        <section className="section">
          <div className="wrap">
            <Head label="Moments of service" title="From the field" action={<Link className="link" to="/gallery">Full gallery →</Link>} />
            <div className="mosaic">
              {strip.map((p, i) => (
                <button key={p.id} className={i === 0 ? 'big' : ''} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt ?? p.title}`}>
                  <img src={i === 0 ? p.url : p.thumbUrl} alt={p.alt ?? p.title} loading="lazy" />
                  <span>{p.title}</span>
                </button>
              ))}
            </div>
          </div>
          <Lightbox photos={strip} index={open} onChange={setOpen} />
        </section>
      )}

      <section className="section tint">
        <div className="wrap">
          <Head label="Get involved" title="Start serving in three steps" />
          <ol className="steps">
            {steps.map((s, i) => <li key={s.title}><span className="ico" aria-hidden="true">{[icons.userPlus, icons.shield, icons.heart][i]}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
