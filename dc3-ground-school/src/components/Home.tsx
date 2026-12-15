import { CHAPTERS, QUESTIONS } from '../data/course';
import { chapterById, flatPages } from '../lib/course';
import { go } from '../lib/route';
import { getMissed, getProgress } from '../lib/storage';
import { VARIANTS } from '../data/variants';

export default function Home() {
  const prog = getProgress();
  const total = CHAPTERS.reduce((n, c) => n + flatPages(c).length, 0);
  const seen = Object.keys(prog.seen).length;
  const last = prog.last && chapterById(prog.last.chapterId) ? prog.last : null;
  const lastCh = last ? chapterById(last.chapterId)! : null;
  const lastPage = last && lastCh ? flatPages(lastCh)[Math.min(last.pageIndex, flatPages(lastCh).length - 1)] : null;
  const missed = Object.keys(getMissed()).length;

  const resume = () => {
    if (last) go({ name: 'learn', chapterId: last.chapterId, pageIndex: last.pageIndex });
    else go({ name: 'learn', chapterId: CHAPTERS[0].id, pageIndex: 0 });
  };

  return (
    <main className="home">
      <header className="home-head">
        <img className="fp-logo" src="./fp_aviation_logo_full.jpg" alt="FP Aviation" />
        <div className="brand">DC-3 Ground School</div>
        <p className="muted">{VARIANTS['gtm-r1830'].name}</p>
      </header>
      <div className="home-actions">
        <button className="big primary" onClick={resume} data-testid="resume">
          <span className="big-t">{last ? 'Resume Course' : 'Start Course'}</span>
          <span className="big-s">
            {lastCh && lastPage ? `${lastCh.title} · ${lastPage.index + 1} of ${flatPages(lastCh).length}` : `${CHAPTERS[0].title} · 1 of ${flatPages(CHAPTERS[0]).length}`}
          </span>
        </button>
        <button className="big" onClick={() => go({ name: 'browse' })} data-testid="browse">
          <span className="big-t">Browse Chapters</span>
          <span className="big-s">{CHAPTERS.length} chapters · {seen} of {total} pages seen</span>
        </button>
        <button className="big" onClick={() => go({ name: 'questions' })} data-testid="questions">
          <span className="big-t">Questions Only</span>
          <span className="big-s">{QUESTIONS.length} questions{missed ? ` · ${missed} to review` : ''}</span>
        </button>
      </div>
      <nav className="home-links">
        <a href="#/coverage">Source coverage report</a>
        <a href="#/sources">Sources, variants &amp; missing assets</a>
      </nav>
      <p className="disclaimer">
        Study aid built from the DC-3 Ground Training Manual (Aviator Network, 2005). Not an FAA-approved flight manual. Must be reviewed by a
        qualified DC-3 instructor before use in formal training. Always use the AFM and checklists for your aircraft.
      </p>
    </main>
  );
}
