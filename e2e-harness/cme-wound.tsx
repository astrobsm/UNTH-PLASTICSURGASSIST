import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import CMESlideDeck from '../src/components/training/slides/CMESlideDeck';
import { buildSlides } from '../src/components/training/slides/buildSlides';
import { WOUND_CARE_ARTICLES } from '../src/data/cme/wound';
import { loadDeepArticle } from '../src/data/cme/deep';
import type { CMEArticle } from '../src/services/medicalTrainingService';

// ?a=<n> one of the wound articles; ?deep=<key> a lecture-depth rewrite.
const q = new URLSearchParams(location.search);

function Harness({ article }: { article: CMEArticle }) {
  const [i, setI] = useState(Number(q.get('s') || 0));
  const slides = buildSlides(article);
  return (
    <div className="p-2 sm:p-6 max-w-6xl mx-auto">
      <CMESlideDeck slides={slides} articleTitle={article.title} index={i} onIndex={setI} totalSections={article.sections.length} />
    </div>
  );
}

void (async () => {
  const deep = q.get('deep');
  const article = (deep && await loadDeepArticle(deep)) || WOUND_CARE_ARTICLES[Number(q.get('a') || 0)];
  (window as unknown as { slideTitles: string[] }).slideTitles = buildSlides(article).map(s => s.title);
  createRoot(document.getElementById('root')!).render(<Harness article={article} />);
})();
