import { CHAPTERS } from '../data/course';
import { flatPages } from '../lib/course';
import { href } from '../lib/route';
import { getProgress } from '../lib/storage';
import TopBar from './TopBar';

export default function Browse() {
  const seen = getProgress().seen;
  return (
    <div className="screen">
      <TopBar title="Browse Chapters" />
      <main className="browse">
        {CHAPTERS.map((ch) => {
          const pages = flatPages(ch);
          const done = pages.filter((p) => seen[p.key]).length;
          return (
            <section key={ch.id} className="ch-card">
              <a className="ch-head" href={href({ name: 'learn', chapterId: ch.id, pageIndex: 0 })}>
                <span className="ch-num">{ch.number}</span>
                <span className="ch-title">{ch.title}</span>
                <span className={`badge ${ch.status}`}>{ch.status === 'complete' ? `${done}/${pages.length}` : ch.status}</span>
              </a>
              <p className="muted">{ch.summary}</p>
              <ol className="lesson-list">
                {ch.lessons.map((l) => {
                  const first = pages.find((p) => p.lesson === l)!;
                  const lp = pages.filter((p) => p.lesson === l);
                  const ld = lp.filter((p) => seen[p.key]).length;
                  return (
                    <li key={l.id}>
                      <a href={href({ name: 'learn', chapterId: ch.id, pageIndex: first.index })}>
                        {l.title} <span className="muted">· {ld === lp.length ? '✓' : `${ld}/${lp.length}`}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </main>
    </div>
  );
}
