import { about, faqs, relief, leaders, leadersPhoto, pillars, stats } from '../content';
import { Link } from '../router';
import { CtaBand, Head, PageHeader, Reveal } from '../ui';

export default function About() {
  return (
    <>
      <PageHeader label="About SDHS" title={about.title} />
      <section className="section">
        <div className="wrap split">
          <Reveal>{about.paragraphs.map((p) => <p key={p} className="prose">{p}</p>)}</Reveal>
          <Reveal>
            {about.cards.map((c) => <div className="note" key={c.title}><h3>{c.title}</h3><p>{c.text}</p></div>)}
          </Reveal>
        </div>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Head label="Leadership" title="The people guiding SDHS" />
          <figure className="leaders-photo"><img src={leadersPhoto.src} alt={leadersPhoto.alt} loading="lazy" /><figcaption>{leadersPhoto.caption}</figcaption></figure>
          <ul className="leaders">
            {leaders.map((l) => (
              <li key={l.name}>
                {l.photo
                  ? <img src={l.photo} alt={l.name} loading="lazy" />
                  : <span className="monogram" aria-hidden="true">{l.name.replace(/^Sri\s+/, '').trim()[0]}</span>}
                <h3>{l.name}</h3>
                <p className="role">{l.role}</p>
                {l.place && <p className="place">{l.place}</p>}
                {l.note && <p className="muted">{l.note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="impact" aria-label="SDHS in numbers">
        <dl className="wrap impact-row">{stats.map((s) => <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>)}</dl>
      </section>
      <section className="section tint">
        <div className="wrap">
          <Head label="Our strength" title="Four pillars" />
          <ol className="pillar-cards">{pillars.map((p, i) => <li key={p}><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h3>{p}</h3></li>)}</ol>
        </div>
      </section>
      <section className="section relief">
        <div className="wrap">
          <Head label={relief.label} title={relief.title} />
          <p className="prose relief-text">{relief.text}</p>
          <dl className="relief-facts">
            {relief.facts.map((f) => <div key={f.value}><dd>{f.value}</dd><dt>{f.label}</dt></div>)}
          </dl>
          <p className="muted relief-note">{relief.note}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap narrow">
          <Head label="FAQ" title="Frequently asked questions" />
          {faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
          <p><Link to="/faq">See all questions</Link></p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
