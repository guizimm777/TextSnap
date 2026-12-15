import type { Page } from '../types';
import Figure, { PagePhotos } from './Figure';
import { PAGE_PHOTOS } from '../data/pagePhotos';
import { EXPLAIN } from '../data/explain/all';
import { SourceList } from './SourceLink';
import SourceLink from './SourceLink';
import { SIMS } from './sims';
import { VARIANTS } from '../data/variants';
import StepSchematic from './StepSchematic';
import { STEP_SCHEMATICS } from '../data/sims/stepSchematic';

export default function TeachPage({ page }: { page: Extract<Page, { type: 'teach' }> }) {
  const Sim = page.sim ? SIMS[page.sim] : null;
  const photos = PAGE_PHOTOS[page.id];
  // a manual-figure placeholder is replaced by the real pictures when the page has them
  const showFigure = page.figure && !(photos && page.figure.kind === 'manual-figure');
  return (
    <article className="teach">
      <h1>{page.title}</h1>
      {page.variant && <div className="variant-tag">Applies to: {VARIANTS[page.variant]?.name ?? page.variant}</div>}
      <section className="keypoints" aria-label="Key points">
        {page.body.map((p, i) => <p key={i} className="lead">{p}</p>)}
        {page.bullets && (
          <ul className="bullets">{page.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
        )}
      </section>
      {photos && <PagePhotos pageId={page.id} ids={photos} />}
      {(EXPLAIN[page.id] ?? []).map((e, i) => (
        <section key={i} className={`explain ${e.basis ?? ''}`} data-testid="explain">
          <h2>{e.title}</h2>
          {e.basis === 'background' && <div className="bg-note">General background, not from the DC-3 manuals. It explains the manual facts linked below; confirm with your instructor.</div>}
          {e.paras.map((t, j) => <p key={j}>{t}</p>)}
          <div className="explain-src">{e.sources.map((r, k) => <SourceLink key={k} r={r} compact />)}</div>
        </section>
      ))}
      {page.caution && <div className="caution"><strong>CAUTION</strong> {page.caution}</div>}
      {page.facts && (
        <table className="facts">
          <tbody>
            {page.facts.map((f, i) => (
              <tr key={i}>
                <th>{f.item}</th>
                <td className="fact-v">{f.value}</td>
                <td className="fact-s"><SourceLink r={f.source} compact /></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {showFigure && page.figure && <Figure f={page.figure} />}
      {Sim && <Sim />}
      {!Sim && page.sim && STEP_SCHEMATICS[page.sim] && <StepSchematic id={page.sim} />}
      {page.varies && (
        <div className="review varies" data-testid="varies-note">
          <strong>May differ between airplanes:</strong> {page.varies}
        </div>
      )}
      {page.review && (
        <div className="review" data-testid="review-note">
          <strong>Needs instructor review:</strong> {page.review}
        </div>
      )}
      <SourceList refs={page.sources} />
    </article>
  );
}
