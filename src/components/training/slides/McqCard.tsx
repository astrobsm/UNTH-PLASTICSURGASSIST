/**
 * A self-test question as a two-sided card: the question and its options on
 * the front, the answer and the explanation on the back. Tapping turns it over.
 * Nothing is scored here; the scored self-assessment is separate.
 */
import React, { useState } from 'react';
import { RotateCcw, Eye } from 'lucide-react';
import type { MCQQuestion } from '../../../services/medicalTrainingService';
import { Inline } from './markdown';

const letter = (i: number) => String.fromCharCode(65 + i);

export default function McqCard({ question, n, of }: { question: MCQQuestion; n: number; of: number }) {
  const [back, setBack] = useState(false);
  const right = question.correctAnswer;
  return (
    <div className="[perspective:1600px]" data-testid="mcq-card" data-side={back ? 'back' : 'front'}>
      <div className={`relative grid transition-transform duration-500 motion-reduce:transition-none [transform-style:preserve-3d] ${back ? '[transform:rotateY(180deg)]' : ''}`}>
        {/* Front: the question */}
        <div className="[grid-area:1/1] [backface-visibility:hidden]" aria-hidden={back}>
          <p className="text-[0.7em] font-semibold uppercase tracking-wider text-emerald-700">Question {n} of {of} · single best answer</p>
          <p className="mt-2 font-semibold text-gray-900 leading-relaxed"><Inline text={question.question} /></p>
          <ol className="mt-3 space-y-1.5">
            {question.options.map((o, i) => (
              <li key={i} className="flex gap-2 items-start rounded-lg border border-emerald-100 bg-emerald-50/40 px-2.5 py-1.5">
                <span className="shrink-0 w-[1.6em] h-[1.6em] rounded-full bg-emerald-700 text-white text-[0.8em] font-bold flex items-center justify-center">{letter(i)}</span>
                <span className="text-gray-800"><Inline text={o} /></span>
              </li>
            ))}
          </ol>
          <button type="button" onClick={() => setBack(true)} disabled={back}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-amber-400 text-emerald-950 font-bold text-[0.8em] shadow hover:bg-amber-300">
            <Eye className="w-[1.1em] h-[1.1em]" /> Show answer
          </button>
        </div>
        {/* Back: the answer */}
        <div className="[grid-area:1/1] [backface-visibility:hidden] [transform:rotateY(180deg)]" aria-hidden={!back}>
          <p className="text-[0.7em] font-semibold uppercase tracking-wider text-amber-700">Question {n} of {of} · answer</p>
          <div className="mt-2 rounded-xl border-2 border-emerald-600 bg-emerald-50 px-3 py-2">
            <p className="text-[0.75em] font-semibold text-emerald-800">Correct answer</p>
            <p className="font-bold text-emerald-900" data-testid="mcq-answer">
              {letter(right)}. <Inline text={question.options[right] ?? ''} />
            </p>
          </div>
          <p className="mt-3 text-[0.75em] font-semibold text-gray-600">Explanation</p>
          <p className="mt-1 text-gray-800 leading-relaxed"><Inline text={question.explanation} /></p>
          <button type="button" onClick={() => setBack(false)} disabled={!back}
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border-2 border-emerald-600 text-emerald-800 font-semibold text-[0.8em] hover:bg-emerald-50">
            <RotateCcw className="w-[1.1em] h-[1.1em]" /> Back to the question
          </button>
        </div>
      </div>
    </div>
  );
}
