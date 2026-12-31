// Who may change or withdraw a prescription that already exists. This is the
// same list the screens use (AbxStewardship's DOCTOR test): the prescribing
// grades plus administrators. Any signed-in user could change a prescription
// before this — a nurse, student or dietitian account included.
export const PRESCRIPTION_EDIT_ROLES = Object.freeze([
  'consultant', 'senior_registrar', 'junior_registrar', 'registrar', 'house_officer', 'admin', 'super_admin',
]);

export function canEditPrescription(user) {
  return PRESCRIPTION_EDIT_ROLES.includes(String(user?.role ?? ''));
}
