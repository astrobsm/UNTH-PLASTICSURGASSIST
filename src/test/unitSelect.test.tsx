import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import UnitSelect from '../components/UnitSelect';
import { SPECIALTY_GROUPS, SPECIALTY_NAMES, canonicalSpecialty } from '../config/specialties';

describe('shared specialty list', () => {
  it('covers surgery, medicine, paediatrics and paramedical groups with no duplicates', () => {
    const groups = SPECIALTY_GROUPS.map((g) => g.group);
    expect(groups).toEqual(expect.arrayContaining([
      'Surgery', 'Medicine', 'Paediatrics', 'Obstetrics and Gynaecology',
      'Anaesthesia and Critical Care', 'Laboratory and Imaging', 'Allied Health and Paramedical',
    ]));
    expect(new Set(SPECIALTY_NAMES).size).toBe(SPECIALTY_NAMES.length);
    for (const u of ['Physiotherapy', 'Dietetics and Nutrition', 'Nephrology', 'Neurosurgery', 'Neonatology']) {
      expect(SPECIALTY_NAMES).toContain(u);
    }
  });

  it('maps spellings saved before the list existed', () => {
    expect(canonicalSpecialty('Pediatrics')).toBe('General Paediatrics');
    expect(canonicalSpecialty('Orthopaedic')).toBe('Orthopaedics and Trauma');
    expect(canonicalSpecialty('ICU')).toBe('Intensive Care Unit (ICU)');
    expect(canonicalSpecialty('Plastic Surgery')).toBe('Burns, Plastic and Reconstructive Surgery');
    expect(canonicalSpecialty('obstetrics & gynaecology')).toBe('Obstetrics and Gynaecology');
    expect(canonicalSpecialty('Made-up Unit')).toBeNull();
  });
});

describe('UnitSelect', () => {
  it('groups the units and reports the choice', () => {
    const onChange = vi.fn();
    const { container } = render(<UnitSelect value="" onChange={onChange} aria-label="Unit" />);
    expect(container.querySelectorAll('optgroup').length).toBe(SPECIALTY_GROUPS.length);
    fireEvent.change(screen.getByLabelText('Unit'), { target: { value: 'Physiotherapy' } });
    expect(onChange).toHaveBeenCalledWith('Physiotherapy');
  });

  it('shows an old spelling as the matching entry, and keeps an unknown value visible', () => {
    const { rerender } = render(<UnitSelect value="Pediatrics" onChange={() => {}} aria-label="Unit" />);
    expect((screen.getByLabelText('Unit') as HTMLSelectElement).value).toBe('General Paediatrics');
    rerender(<UnitSelect value="Made-up Unit" onChange={() => {}} aria-label="Unit" />);
    expect(screen.getByRole('option', { name: /Made-up Unit \(as recorded/ })).toBeTruthy();
  });

  it('leaves out excluded units', () => {
    render(<UnitSelect value="" onChange={() => {}} exclude={['Cardiology', 'ICU']} aria-label="Unit" />);
    expect(screen.queryByRole('option', { name: 'Cardiology' })).toBeNull();
    expect(screen.queryByRole('option', { name: 'Intensive Care Unit (ICU)' })).toBeNull();
    expect(screen.getByRole('option', { name: 'Nephrology' })).toBeTruthy();
  });
});
