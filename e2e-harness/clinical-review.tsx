/** Test-only page: the real clinical review dialogs (?form=review|initial|followup); no server needed until saving. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { TemplatedReviewForm } from '../src/components/clinical/templates/TemplatedReviewForm';
import { InitialEncounterForm } from '../src/components/clinical/clerking/InitialEncounterForm';
import { FollowUpEncounterForm } from '../src/components/clinical/clerking/FollowUpEncounterForm';

localStorage.setItem('auth_token', 'test-token');
const form = new URLSearchParams(location.search).get('form') || 'review';
const common = { patientId: 'p1', patientLabel: 'EGBO FRANCIS · PT-209272', ctx: { ageYears: 58, sex: 'Male' }, userName: 'Dr Douglas', canSign: true, onClose: () => {}, onSaved: () => {} };
const el = form === 'initial'
  ? <InitialEncounterForm {...common} existing={null} />
  : form === 'followup'
    ? <FollowUpEncounterForm {...(common as any)} problems={[]} planItems={[]} initial={null} existing={null} />
    : <TemplatedReviewForm {...common} encounters={[]} />;
createRoot(document.getElementById('root')!).render(el);
