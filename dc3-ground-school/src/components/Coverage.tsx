import { CHAPTERS, QUESTIONS } from '../data/course';
import { COVERAGE } from '../data/coverage';
import { SOURCES } from '../data/sources';
import TopBar from './TopBar';
import SourceLink from './SourceLink';

export function coverageStats() {
  const by: Record<string, number> = {};
  COVERAGE.forEach((c) => (by[c.status] = (by[c.status] ?? 0) + 1));
  return by;
}

export default function Coverage() {
  const stats = coverageStats();
  const reviews = CHAPTERS.flatMap((ch) => ch.lessons.flatMap((l) => l.pages.filter((p) => p.type === 'teach' && p.review).map((p) => ({ ch, p }))));
  return (
    <div className="screen">
      <TopBar title="Source coverage report" sub={`${COVERAGE.length} source topics · ${QUESTIONS.length} questions`} />
      <main className="coverage">
        <div className="stat-row">
          {['covered', 'partial', 'needs-review', 'not-covered', 'not-applicable'].map((s) => (
            <div key={s} className={`stat ${s}`}><b>{stats[s] ?? 0}</b><span>{s.replace('-', ' ')}</span></div>
          ))}
        </div>
        {SOURCES.filter((d) => COVERAGE.some((c) => c.doc === d.id)).map((d) => (
          <section key={d.id}>
            <h2>{d.id} · {d.title.replace('DC-3 Ground Training Manual — ', '')} <span className="muted small">rev. {d.revision}</span></h2>
            <table className="cov">
              <thead><tr><th>Topic</th><th>Page</th><th>Status</th><th>Note</th></tr></thead>
              <tbody>
                {COVERAGE.filter((c) => c.doc === d.id).map((c, i) => (
                  <tr key={i} className={c.status}>
                    <td>{c.topic}</td>
                    <td><SourceLink r={{ doc: c.doc, page: c.page }} compact /></td>
                    <td><span className={`badge ${c.status}`}>{c.status.replace('-', ' ')}</span></td>
                    <td className="small">{c.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ))}
        <section>
          <h2>Open technical questions ({reviews.length})</h2>
          <ul className="review-list">
            {reviews.map(({ ch, p }) => p.type === 'teach' && (
              <li key={p.id}><strong>{ch.title} — {p.title}:</strong> {p.review}</li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
}
