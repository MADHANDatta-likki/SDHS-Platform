import { faqs } from '../faqs';
import { CtaBand, PageHeader } from '../ui';

export default function Faq() {
  return (
    <>
      <PageHeader label="FAQ" title="Frequently asked questions" />
      <section className="section">
        <div className="wrap">
          {faqs.map((f, i) => <details key={f.q} open={i === 0}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
