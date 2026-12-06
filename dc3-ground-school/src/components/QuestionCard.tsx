import type { Question } from '../types';
import { SourceList } from './SourceLink';
import Figure from './Figure';

/**
 * One question. Choices are shown in `order` (shuffled ids); correctness is
 * always decided by choice id. Rationale and source stay hidden until revealed.
 */
export default function QuestionCard({ q, order, selected, revealed, onSelect, onSubmit, submitLabel = 'Submit answer', hideSubmit }: {
  q: Question; order: string[]; selected?: string; revealed: boolean;
  onSelect: (choiceId: string) => void; onSubmit?: () => void; submitLabel?: string; hideSubmit?: boolean;
}) {
  const correct = selected === q.answer;
  return (
    <div className="qcard" data-qid={q.id}>
      <h2 className="q-stem">{q.stem}</h2>
      {q.figure && <Figure f={q.figure} />}
      <div className="choices" role="radiogroup" aria-label="Answer choices">
        {order.map((cid, i) => {
          const c = q.choices.find((x) => x.id === cid)!;
          const state = revealed ? (cid === q.answer ? 'right' : cid === selected ? 'wrong' : '') : cid === selected ? 'sel' : '';
          return (
            <button
              key={cid}
              role="radio"
              aria-checked={cid === selected}
              className={`choice ${state}`}
              onClick={() => onSelect(cid)}
              disabled={revealed}
              data-choice={cid}
            >
              <span className="choice-l">{String.fromCharCode(65 + i)}</span>
              <span>{c.text}</span>
            </button>
          );
        })}
      </div>
      {!revealed && !hideSubmit && onSubmit && (
        <button className="submit" onClick={onSubmit} disabled={!selected} data-testid="submit">{submitLabel}</button>
      )}
      {revealed && (
        <div className={`feedback ${correct ? 'ok' : 'no'}`} data-testid="feedback">
          <strong>{correct ? 'Correct.' : selected ? 'Not quite.' : 'Not answered.'}</strong> {q.rationale}
          <SourceList refs={[q.source]} />
        </div>
      )}
    </div>
  );
}
