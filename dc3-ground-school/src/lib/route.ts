import { useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'browse' }
  | { name: 'learn'; chapterId: string; pageIndex: number }
  | { name: 'questions' }
  | { name: 'coverage' }
  | { name: 'sources' };

export function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  switch (parts[0]) {
    case 'browse': return { name: 'browse' };
    case 'learn': return { name: 'learn', chapterId: parts[1] ?? '', pageIndex: Math.max(0, Number(parts[2] ?? 1) - 1 || 0) };
    case 'questions': return { name: 'questions' };
    case 'coverage': return { name: 'coverage' };
    case 'sources': return { name: 'sources' };
    default: return { name: 'home' };
  }
}

export const href = (r: Route): string => {
  switch (r.name) {
    case 'learn': return `#/learn/${r.chapterId}/${r.pageIndex + 1}`;
    case 'home': return '#/';
    default: return `#/${r.name}`;
  }
};

export const go = (r: Route) => { location.hash = href(r); };

export function useRoute(): Route {
  const [r, setR] = useState(() => parse(location.hash));
  useEffect(() => {
    const on = () => setR(parse(location.hash));
    addEventListener('hashchange', on);
    return () => removeEventListener('hashchange', on);
  }, []);
  return r;
}
