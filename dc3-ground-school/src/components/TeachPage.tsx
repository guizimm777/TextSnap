import type { Page } from '../types';
import Figure from './Figure';
import { SourceList } from './SourceLink';
import SourceLink from './SourceLink';
import { SIMS } from './sims';
import { VARIANTS } from '../data/variants';
import StepSchematic from './StepSchematic';
import { STEP_SCHEMATICS } from '../data/sims/stepSchematic';

export default function TeachPage({ page }: { page: Extract<Page, { type: 'teach' }> }) {
  const Sim = page.sim ? SIMS[page.sim] : null;
  return (
    <article className="teach">
      <h1>{page.title}</h1>
      {page.variant && <div className="variant-tag">Applies to: {VARIANTS[page.variant]?.name ?? page.variant}</div>}
      {page.body.map((p, i) => <p key={i} className="lead">{p}</p>)}
      {page.bullets && (
        <ul className="bullets">{page.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
      )}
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
      {page.figure && <Figure f={page.figure} />}
      {Sim && <Sim />}
      {!Sim && page.sim && STEP_SCHEMATICS[page.sim] && <StepSchematic id={page.sim} />}
      {page.review && (
        <div className="review" data-testid="review-note">
          <strong>Needs instructor review:</strong> {page.review}
        </div>
      )}
      <SourceList refs={page.sources} />
    </article>
  );
}
