import { useEffect } from 'react';
import { useRoute } from './lib/route';
import { narrator } from './lib/narration';
import Home from './components/Home';
import Browse from './components/Browse';
import Course from './components/Course';
import QuestionsOnly from './components/QuestionsOnly';
import Coverage from './components/Coverage';
import Sources from './components/Sources';

export default function App() {
  const route = useRoute();
  // Leaving a screen always silences narration.
  useEffect(() => () => narrator.stop(), [route.name]);
  switch (route.name) {
    case 'browse': return <Browse />;
    case 'learn': return <Course chapterId={route.chapterId} pageIndex={route.pageIndex} />;
    case 'questions': return <QuestionsOnly />;
    case 'coverage': return <Coverage />;
    case 'sources': return <Sources />;
    default: return <Home />;
  }
}
