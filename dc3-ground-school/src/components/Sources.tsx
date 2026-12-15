import { INVENTORY } from '../data/inventory';
import { MISSING_ASSETS } from '../data/media';
import { VARIANTS } from '../data/variants';
import { CHAPTERS } from '../data/course';
import TopBar from './TopBar';
import Figure from './Figure';
import { PAGE_PHOTOS } from '../data/pagePhotos';
import { FIGURES, imageRef } from '../data/figures';
import type { ManualFigure } from '../types';

export default function Sources() {
  const figs = CHAPTERS.flatMap((ch) => ch.lessons.flatMap((l) => l.pages.flatMap((p) => (p.type === 'teach' && p.figure?.kind === 'manual-figure' && !PAGE_PHOTOS[p.id] ? [{ ch, f: p.figure as ManualFigure }] : []))));
  return (
    <div className="screen">
      <TopBar title="Sources, variants & missing assets" />
      <main className="coverage">
        <section>
          <h2>Aircraft configurations</h2>
          {Object.entries(VARIANTS).map(([id, v]) => (
            <div key={id} className="variant-card"><strong>{v.name}</strong><p>{v.description}</p></div>
          ))}
        </section>
        <section>
          <h2>Source inventory ({INVENTORY.length} files)</h2>
          <table className="cov">
            <thead><tr><th>File</th><th>Scope</th><th>Date</th><th>Size</th><th>Use in course</th></tr></thead>
            <tbody>
              {INVENTORY.map((i) => (
                <tr key={i.file} className={i.use}>
                  <td>{i.file}{i.note && <div className="muted small">{i.note}</div>}</td>
                  <td>{i.scope}</td><td>{i.date}</td><td>{i.size}</td>
                  <td><span className={`badge ${i.use}`}>{i.use.replace(/-/g, ' ')}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
        <section>
          <h2>Missing assets</h2>
          {MISSING_ASSETS.map((m) => (
            <div key={m.id} className="variant-card">
              <strong>{m.what}</strong>
              <p><b>Why missing:</b> {m.reason}</p>
              <p><b>Used instead:</b> {m.usedInstead}</p>
            </div>
          ))}
          <h3>Real manual pictures ({Object.keys(FIGURES).length})</h3>
          <p className="muted small">Cut from the GTM PDFs by “npm run figures” (see README). They stay on your machine and are never committed.</p>
          <ul className="small">{Object.values(FIGURES).map((f) => <li key={f.id}>{f.caption} · {f.kind} · {imageRef(f).doc} {imageRef(f).page}</li>)}</ul>
          <h3>Manual figures referenced but not extracted ({figs.length})</h3>
          {figs.map(({ ch, f }) => <div key={f.id}><div className="muted small">{ch.title}</div><Figure f={f} /></div>)}
        </section>
        <section>
          <h2>Usage rights</h2>
          <p>GTM 0.4: the manuals are © Gryder Networks, LLC; they may be copied for personal use and distributed free of charge if accompanied by the full preface and disclaimer. This course quotes and paraphrases them for personal study and links to your own copies in Google Drive; it does not redistribute the PDFs (public/sources is git-ignored).</p>
        </section>
      </main>
    </div>
  );
}
