import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import CMESlideDeck from '../src/components/training/slides/CMESlideDeck';
import { buildSlides } from '../src/components/training/slides/buildSlides';
import { WOUND_CARE_ARTICLES } from '../src/data/cme/wound';

const q = new URLSearchParams(location.search);
const article = WOUND_CARE_ARTICLES[Number(q.get('a') || 0)];
const slides = buildSlides(article);
(window as unknown as { slideTitles: string[] }).slideTitles = slides.map(s => s.title);

function Harness() {
  const [i, setI] = useState(Number(q.get('s') || 0));
  return (
    <div className="p-2 sm:p-6 max-w-6xl mx-auto">
      <CMESlideDeck slides={slides} articleTitle={article.title} index={i} onIndex={setI} totalSections={article.sections.length} />
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<Harness />);
