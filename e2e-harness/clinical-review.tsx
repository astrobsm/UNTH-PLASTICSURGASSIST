/** Test-only page: the real clinical review dialogs (?form=review|initial|followup); no server needed until saving. */
import React from 'react';
import { createRoot } from 'react-dom/client';
import '../src/index.css';
import { TemplatedReviewForm } from '../src/components/clinical/templates/TemplatedReviewForm';
import { InitialEncounterForm } from '../src/components/clinical/clerking/InitialEncounterForm';
import { FollowUpEncounterForm } from '../src/components/clinical/clerking/FollowUpEncounterForm';

localStorage.setItem('auth_token', 'test-token');
const params = new URLSearchParams(location.search);
const form = params.get('form') || 'review';
// ?age=2 opens the dialog for a (synthetic) child.
const age = params.get('age');
// ?pid=7 gives a numeric (real-shaped) patient id, e.g. to offer the patient's photographs.
const common = { patientId: params.get('pid') || 'p1', patientLabel: age ? 'TEST CHILD · PT-000002' : 'EGBO FRANCIS · PT-209272', ctx: { ageYears: age ? Number(age) : 58, sex: 'Male' }, userName: 'Dr Douglas', canSign: true, onClose: () => {}, onSaved: () => {} };
const el = form === 'initial'
  ? <InitialEncounterForm {...common} existing={null} />
  : form === 'followup'
    ? <FollowUpEncounterForm {...(common as any)} problems={[]} planItems={[]} initial={null} existing={null} />
    : <TemplatedReviewForm {...common} encounters={[]} />;
createRoot(document.getElementById('root')!).render(el);
