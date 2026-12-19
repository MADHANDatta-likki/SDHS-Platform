import { LEGAL_REVIEWED, LEGAL_UPDATED, type LegalDoc } from '../legal';
import { Link } from '../router';
import { PageHeader } from '../ui';

export default function Legal({ doc, other }: { doc: LegalDoc; other: { to: string; label: string } }) {
  return (
    <>
      <PageHeader label="Legal" title={doc.title} text={`Last updated ${LEGAL_UPDATED}`} />
      <section className="section">
        <div className="wrap narrow legal">
          {import.meta.env.DEV && !LEGAL_REVIEWED && <p className="draft-note">Preview only: have SDHS’s legal adviser review this text before launch.</p>}
          <p className="prose">{doc.intro}</p>
          {doc.sections.map((s, i) => (
            <section key={s.title}>
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>{s.title}</h2>
              {s.body.map((p) => <p key={p} className="prose">{p}</p>)}
              {s.list && <ul>{s.list.map((li) => <li key={li}>{li}</li>)}</ul>}
            </section>
          ))}
          <p className="legal-more"><Link className="link" to={other.to}>{other.label} →</Link></p>
        </div>
      </section>
    </>
  );
}
