/**
 * The consult review: the analyses a research supervisor would run first on
 * a plastic surgery consult register, each one a ready answer to a question of
 * research interest. They run on whatever data there is; an analysis the data
 * cannot support (too few records, one group only) reports why instead.
 *
 * Also: topic suggestions worked out from the data itself — which questions
 * the register has enough records to answer.
 */
import { runAnalysis, levels, type AnalysisResult, type AnalysisSpec, type Row, type Variable } from './analysis';

export interface ReviewItem { question: string; spec: AnalysisSpec }
export interface ReviewSection { title: string; items: ReviewItem[] }

const A = (question: string, spec: AnalysisSpec): ReviewItem => ({ question, spec: { ...spec, id: `review-${spec.outcome}-${(spec.factors || []).join('-')}-${spec.test}` } });

export const REVIEW: ReviewSection[] = [
  {
    title: 'Who is referred',
    items: [
      A('How old are the patients referred?', { test: 'descriptives', outcome: 'age' }),
      A('What is the age distribution?', { test: 'frequencies', outcome: 'age_group' }),
      A('What is the sex distribution?', { test: 'frequencies', outcome: 'sex' }),
      A('Does age differ by diagnostic category?', { test: 'auto', outcome: 'age', factors: ['category_label'] }),
      A('Is the case mix different between the sexes?', { test: 'crosstab', outcome: 'category_label', factors: ['sex'], topLevels: 6 }),
    ],
  },
  {
    title: 'What they are referred for',
    items: [
      A('What is the spectrum of conditions referred?', { test: 'frequencies', outcome: 'category_label' }),
      A('Which departments refer to plastic surgery?', { test: 'frequencies', outcome: 'referring_department' }),
      A('Does the case mix differ by referring department?', { test: 'crosstab', outcome: 'category_label', factors: ['referring_department'], topLevels: 5 }),
      A('How many consults involve more than one problem?', { test: 'frequencies', outcome: 'multiple_problems' }),
      A('How urgent are the referrals?', { test: 'frequencies', outcome: 'urgency' }),
      A('Does urgency differ by diagnostic category?', { test: 'crosstab', outcome: 'urgency', factors: ['category_label'], topLevels: 6 }),
      A('How many come from other hospitals?', { test: 'frequencies', outcome: 'external_referral' }),
    ],
  },
  {
    title: 'When they arrive',
    items: [
      A('How has the consult load changed month by month?', { test: 'frequencies', outcome: 'month' }),
      A('Which days of the week are busiest?', { test: 'frequencies', outcome: 'weekday' }),
      A('What share arrives out of hours?', { test: 'frequencies', outcome: 'out_of_hours' }),
      A('Are emergencies more often out of hours?', { test: 'crosstab', outcome: 'out_of_hours', factors: ['urgency'] }),
      A('Is there seasonal variation in the conditions referred?', { test: 'crosstab', outcome: 'category_label', factors: ['season'], topLevels: 6 }),
    ],
  },
  {
    title: 'How quickly we respond',
    items: [
      A('How long until a consult is reviewed?', { test: 'descriptives', outcome: 'hours_to_review' }),
      A('What share is reviewed within 24 hours?', { test: 'frequencies', outcome: 'reviewed_within_24h' }),
      A('Does time to review depend on urgency?', { test: 'auto', outcome: 'hours_to_review', factors: ['urgency'] }),
      A('Are out-of-hours consults reviewed more slowly?', { test: 'auto', outcome: 'hours_to_review', factors: ['out_of_hours'] }),
      A('Is review within 24 hours less likely at weekends?', { test: 'crosstab', outcome: 'reviewed_within_24h', factors: ['weekend'] }),
      A('Does the way a consult arrives affect time to review?', { test: 'auto', outcome: 'hours_to_review', factors: ['source'] }),
      A('How long until the consult is closed?', { test: 'descriptives', outcome: 'hours_to_close' }),
    ],
  },
  {
    title: 'What happens to the patients',
    items: [
      A('How many consults lead to surgery?', { test: 'frequencies', outcome: 'surgery_performed' }),
      A('Which conditions most often need surgery?', { test: 'crosstab', outcome: 'surgery_performed', factors: ['category_label'], topLevels: 6 }),
      A('How long from consult to surgery?', { test: 'descriptives', outcome: 'days_to_surgery' }),
      A('How long do patients stay?', { test: 'descriptives', outcome: 'length_of_stay_days' }),
      A('Does length of stay differ by condition?', { test: 'auto', outcome: 'length_of_stay_days', factors: ['category_label'] }),
      A('Is length of stay related to age?', { test: 'auto', outcome: 'length_of_stay_days', factors: ['age'] }),
      A('What are the discharge outcomes?', { test: 'frequencies', outcome: 'outcome' }),
      A('Is mortality associated with the condition?', { test: 'crosstab', outcome: 'died', factors: ['category_label'], topLevels: 5 }),
      A('What independently predicts surgery?', { test: 'logistic_regression', outcome: 'surgery_performed', factors: ['age', 'sex', 'urgency', 'out_of_hours'] }),
    ],
  },
];

export interface ReviewOutcome { question: string; result?: AnalysisResult; error?: string }

export function runReview(rows: Row[], variables: Variable[]): { title: string; outcomes: ReviewOutcome[] }[] {
  return REVIEW.map((sec) => ({
    title: sec.title,
    outcomes: sec.items.map((it) => {
      try { return { question: it.question, result: runAnalysis({ ...it.spec, title: it.question }, rows, variables) }; }
      catch (e: any) { return { question: it.question, error: e?.message || 'Could not run with the current data.' }; }
    }),
  }));
}

/** Headline figures for the top of the page. */
export function headline(rows: Row[]) {
  const n = rows.length;
  const share = (k: string) => { const v = rows.filter((r) => r[k] != null); return v.length ? Math.round((v.filter((r) => r[k] === true).length / v.length) * 1000) / 10 : null; };
  const median = (k: string) => {
    const xs = rows.map((r) => r[k]).filter((x) => typeof x === 'number' && Number.isFinite(x)).sort((a, b) => a - b);
    if (!xs.length) return null; const m = Math.floor(xs.length / 2);
    return xs.length % 2 ? xs[m] : (xs[m - 1] + xs[m]) / 2;
  };
  const top = (k: string) => { const c = new Map<string, number>(); for (const r of rows) if (r[k] != null) c.set(String(r[k]), (c.get(String(r[k])) || 0) + 1); return [...c.entries()].sort((a, b) => b[1] - a[1])[0] || null; };
  return {
    n,
    medianHoursToReview: median('hours_to_review'),
    reviewedWithin24h: share('reviewed_within_24h'),
    outOfHours: share('out_of_hours'),
    surgery: share('surgery_performed'),
    topCategory: top('category_label'),
    topDepartment: top('referring_department'),
  };
}

export interface TopicSuggestion {
  title: string; design: string; question: string; outcome: string; explanatory: string[]; analysis: string;
  rationale: string; journal: string; feasibility: 'high' | 'moderate' | 'low'; n: number; source: 'data' | 'claude';
}

/** Topics the register can answer, with the numbers behind them. */
export function suggestTopics(rows: Row[], variables: Variable[]): TopicSuggestion[] {
  const V = (k: string) => variables.find((v) => v.key === k)!;
  const has = (k: string) => rows.filter((r) => r[k] != null && r[k] !== '').length;
  const feas = (n: number): TopicSuggestion['feasibility'] => (n >= 150 ? 'high' : n >= 60 ? 'moderate' : 'low');
  const cats = levels(rows, V('category_label'));
  const catN = (label: string) => rows.filter((r) => r.category_label === label).length;
  const out: TopicSuggestion[] = [];
  const push = (t: Omit<TopicSuggestion, 'feasibility' | 'source'>) => out.push({ ...t, feasibility: feas(t.n), source: 'data' });

  push({
    title: 'Pattern of inter-departmental plastic surgery consultations in a Nigerian tertiary hospital',
    design: 'Retrospective cross-sectional study', n: rows.length,
    question: 'What conditions are referred to plastic surgery, by which departments, and with what urgency?',
    outcome: 'category_label', explanatory: ['referring_department', 'urgency', 'age_group', 'sex'],
    analysis: 'Frequencies; chi-square tests of case mix by department, age group and sex.',
    rationale: 'Describes the hidden workload of a plastic surgery service and informs staffing and training in the sub-region.',
    journal: 'Nigerian Journal of Plastic Surgery; Nigerian Journal of Clinical Practice',
  });
  push({
    title: 'Timeliness of plastic surgery consult responses and its determinants',
    design: 'Retrospective cohort (service evaluation)', n: has('hours_to_review'),
    question: 'How quickly are consults reviewed, and are out-of-hours, weekend and emergency consults reviewed within 24 hours?',
    outcome: 'reviewed_within_24h', explanatory: ['out_of_hours', 'weekend', 'urgency', 'source'],
    analysis: 'Median (IQR) time to review; Mann–Whitney / Kruskal–Wallis; logistic regression for review within 24 hours.',
    rationale: 'Consult delays prolong admission and worsen wound outcomes; a measurable quality indicator for audit.',
    journal: 'BMJ Open Quality; West African Journal of Medicine',
  });
  push({
    title: 'Predictors of surgical intervention among patients referred to plastic surgery',
    design: 'Retrospective cohort', n: has('surgery_performed'),
    question: 'Which patient and referral characteristics predict the need for surgery?',
    outcome: 'surgery_performed', explanatory: ['age', 'sex', 'category_label', 'urgency'],
    analysis: 'Chi-square; multivariable binary logistic regression (adjusted odds ratios).',
    rationale: 'Helps triage and theatre planning in a resource-limited setting.',
    journal: 'Annals of African Surgery; Nigerian Journal of Surgery',
  });
  if (has('length_of_stay_days') >= 20) push({
    title: 'Length of hospital stay after plastic surgery consultation and its determinants',
    design: 'Retrospective cohort', n: has('length_of_stay_days'),
    question: 'How long do consult patients stay, and what prolongs it?',
    outcome: 'length_of_stay_days', explanatory: ['category_label', 'age', 'surgery_performed', 'days_to_surgery'],
    analysis: 'Median (IQR); Kruskal–Wallis; Spearman correlation; linear regression on log length of stay.',
    rationale: 'Bed occupancy and out-of-pocket costs are major burdens for patients in Nigeria.',
    journal: 'Nigerian Journal of Clinical Practice',
  });
  for (const [label, key, journal, extra] of [
    ['Burns', 'burns', 'Burns; Annals of Burns and Fire Disasters', 'aetiology, season and age'],
    ['Diabetic foot disease', 'diabetic', 'Journal of Wound Care; Nigerian Journal of Medicine', 'surgery and outcome'],
    ['Necrotising soft tissue infection', 'nsti', 'Annals of African Surgery', 'surgery, length of stay and mortality'],
    ['Pressure injury', 'pressure', 'International Wound Journal', 'age, referring department and outcome'],
    ['Surgical wound complication', 'ssi', 'Surgical Infections; Nigerian Journal of Surgery', 'referring department and surgery'],
    ['Trauma / acute soft tissue injury', 'trauma', 'Injury; Nigerian Journal of Surgery', 'age, sex and time of arrival'],
  ] as const) {
    const n = catN(label);
    if (n >= 10 && cats.includes(label)) push({
      title: `${label} referred to plastic surgery: presentation, management and outcome`,
      design: 'Retrospective case series', n,
      question: `What are the characteristics, ${extra} of patients with ${label.toLowerCase()} referred to the unit?`,
      outcome: 'outcome', explanatory: ['age', 'sex', 'surgery_performed', 'length_of_stay_days'],
      analysis: `Filter the dataset to diagnostic category = ${label}; descriptive statistics, chi-square and Mann–Whitney tests.`,
      rationale: `A focused series for the sub-region, where ${label.toLowerCase()} often presents late.`,
      journal,
    });
  }
  if (has('out_of_hours') >= 30) push({
    title: 'Out-of-hours plastic surgery consultations: workload and implications for the on-call rota',
    design: 'Retrospective cross-sectional study', n: has('out_of_hours'),
    question: 'What proportion of consults arrive out of hours or at weekends, and are they more urgent?',
    outcome: 'out_of_hours', explanatory: ['urgency', 'category_label', 'weekday'],
    analysis: 'Frequencies; chi-square of out-of-hours arrival by urgency and category.',
    rationale: 'Evidence for on-call staffing and resident welfare in a Nigerian training hospital.',
    journal: 'Nigerian Medical Journal',
  });
  if (has('season') >= 60) push({
    title: 'Seasonal variation in plastic surgery referrals in south-east Nigeria',
    design: 'Retrospective time-series description', n: has('season'),
    question: 'Do burns, trauma and infections vary between the rainy and dry seasons?',
    outcome: 'category_label', explanatory: ['season', 'month'],
    analysis: 'Chi-square of category by season; monthly counts.',
    rationale: 'Harmattan, festive-season kerosene and cooking-gas burns and rainy-season road crashes have service implications.',
    journal: 'Burns; Nigerian Journal of Clinical Practice',
  });
  return out.sort((a, b) => b.n - a.n);
}

/** What the topic suggester (Claude) is told about the data — aggregate only. */
export function dataProfile(rows: Row[], variables: Variable[]) {
  return {
    n: rows.length,
    variables: variables.filter((v) => !['id', 'text'].includes(v.type)).map((v) => {
      const present = rows.filter((r) => r[v.key] != null && r[v.key] !== '').length;
      const base = { key: v.key, label: v.label, type: v.type, recorded: present };
      if (v.type === 'categorical' || v.type === 'binary') {
        const c = new Map<string, number>();
        for (const r of rows) if (r[v.key] != null) c.set(String(r[v.key]), (c.get(String(r[v.key])) || 0) + 1);
        return { ...base, levels: Object.fromEntries([...c.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12)) };
      }
      return base;
    }),
  };
}
