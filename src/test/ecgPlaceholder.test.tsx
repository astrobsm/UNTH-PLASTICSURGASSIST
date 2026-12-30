/**
 * The old "Run AI ECG Interpretation" button wrote the same fixed "normal"
 * reading for every ECG image. These tests pin the detector for saved copies of
 * that text and the typed-reading fields that replaced the button.
 */
import { describe, it, expect, vi } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { render, screen, fireEvent } from '@testing-library/react';
import {
  isPlaceholderEcgReading,
  hasPlaceholderEcg,
  PLACEHOLDER_ECG_INTERPRETATION,
  PLACEHOLDER_ECG_RECOMMENDATION,
  PLACEHOLDER_ECG_WARNING,
} from '../utils/ecgPlaceholder';
import EcgReadingFields from '../components/booking/EcgReadingFields';

describe('isPlaceholderEcgReading', () => {
  it('flags both exact placeholder strings', () => {
    expect(isPlaceholderEcgReading(PLACEHOLDER_ECG_INTERPRETATION)).toBe(true);
    expect(isPlaceholderEcgReading(PLACEHOLDER_ECG_RECOMMENDATION)).toBe(true);
  });

  it('ignores whitespace and case differences', () => {
    expect(isPlaceholderEcgReading(`  ${PLACEHOLDER_ECG_RECOMMENDATION.toUpperCase()}\n`)).toBe(true);
    expect(isPlaceholderEcgReading(PLACEHOLDER_ECG_INTERPRETATION.replace(/ /g, '  '))).toBe(true);
  });

  it('does not flag a real reading, an edited placeholder, or empty values', () => {
    expect(isPlaceholderEcgReading('Sinus rhythm 84 bpm, normal axis, no ST changes.')).toBe(false);
    expect(isPlaceholderEcgReading(`${PLACEHOLDER_ECG_INTERPRETATION} Old inferior Q waves.`)).toBe(false);
    expect(isPlaceholderEcgReading('Normal sinus rhythm')).toBe(false);
    expect(isPlaceholderEcgReading('')).toBe(false);
    expect(isPlaceholderEcgReading(undefined)).toBe(false);
    expect(isPlaceholderEcgReading(null)).toBe(false);
  });

  it('hasPlaceholderEcg checks either field of a record', () => {
    expect(hasPlaceholderEcg({ ecg_interpretation: 'AF 110', ecg_recommendations: PLACEHOLDER_ECG_RECOMMENDATION })).toBe(true);
    expect(hasPlaceholderEcg({ ecg_interpretation: 'AF 110', ecg_recommendations: 'Cardiology review' })).toBe(false);
    expect(hasPlaceholderEcg(null)).toBe(false);
  });
});

describe('EcgReadingFields', () => {
  it('shows the warning and strikes through saved placeholder text instead of presenting it', () => {
    const onChange = vi.fn();
    render(
      <EcgReadingFields
        interpretation={PLACEHOLDER_ECG_INTERPRETATION}
        recommendations={PLACEHOLDER_ECG_RECOMMENDATION}
        onChange={onChange}
      />,
    );
    expect(screen.getByRole('alert').textContent).toContain(PLACEHOLDER_ECG_WARNING);
    expect(screen.getByTestId('ecg-placeholder-interpretation').tagName).toBe('S');
    expect(screen.getByTestId('ecg-placeholder-recommendation').tagName).toBe('S');
    // The editable boxes start empty: the placeholder is never offered as the reading.
    const boxes = screen.getAllByRole('textbox') as HTMLTextAreaElement[];
    expect(boxes.map((b) => b.value)).toEqual(['', '']);

    fireEvent.change(boxes[0], { target: { value: 'Sinus tachycardia 112 bpm' } });
    expect(onChange).toHaveBeenCalledWith({ ecg_interpretation: 'Sinus tachycardia 112 bpm' });

    fireEvent.click(screen.getByText('Clear placeholder text'));
    expect(onChange).toHaveBeenLastCalledWith({ ecg_interpretation: '', ecg_recommendations: '' });
  });

  it('shows a real reading in the box with no warning', () => {
    render(<EcgReadingFields interpretation="Sinus rhythm 70 bpm" recommendations="Fit for GA" onChange={() => {}} />);
    expect(screen.queryByRole('alert')).toBeNull();
    const boxes = screen.getAllByRole('textbox') as HTMLTextAreaElement[];
    expect(boxes.map((b) => b.value)).toEqual(['Sinus rhythm 70 bpm', 'Fit for GA']);
    expect(screen.getByText(/Your reading of the ECG/)).toBeTruthy();
  });
});

describe('booking register source', () => {
  const src = readFileSync(resolve(__dirname, '../pages/BookingRegisterPage.tsx'), 'utf8');
  it('no longer writes a fixed ECG reading or offers an AI ECG button', () => {
    expect(src).not.toContain('Run AI ECG Interpretation');
    expect(src).not.toContain('interpretECG');
    expect(src).not.toContain('No cardiac contraindication to surgery');
    expect(src).toContain('<EcgReadingFields');
  });
});
