/**
 * The encounter scanner collects several documents before reading them.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const enqueueScan = vi.fn();
const readScan = vi.fn();
vi.mock('../services/scanQueue', () => ({
  enqueueScan: (...a: any[]) => enqueueScan(...a),
  readScan: (...a: any[]) => readScan(...a),
  markScanApplied: async () => {},
  discardScan: async () => {},
  retryScan: async () => {},
  announceScanReady: () => {},
  patientKeyOf: () => 'tst/0001',
}));
vi.mock('../hooks/useScanJobs', () => ({ useScanJobs: () => [] }));

import { DocumentScannerModal } from '../components/DocumentScannerModal';

const img = (name: string) => new File([new Uint8Array(8)], name, { type: 'image/jpeg' });
const pdf = (name: string) => new File([new Uint8Array(8)], name, { type: 'application/pdf' });

function open(multiDocument: boolean) {
  return render(
    <DocumentScannerModal
      isOpen onClose={() => {}} onFieldsExtracted={() => {}}
      documentType="clinical_note" targetForm="progress_note"
      patientContext={{ name: 'Test Patient', hospitalNumber: 'TST/0001' }}
      multiDocument={multiDocument}
    />,
  );
}

beforeEach(() => {
  enqueueScan.mockReset().mockImplementation(async (i: any) => ({ id: 'job1', status: 'queued', page_refs: (i.sources || [i.source]).map(() => 'r'), mode: i.mode }));
  readScan.mockReset().mockImplementation(async () => ({
    id: 'job1', status: 'ready', mode: 'merge', page_refs: ['a', 'b', 'c'],
    result: { text: 't', structuredData: { subjective: 'Itching', plan: 'Garment' }, confidence: 0.9, aiConfidence: 0.9, aiProcessed: true, documentType: 'clinical_note' },
  }));
});

describe('encounter scanner tray', () => {
  it('collects uploads and photos, lets one be removed, then reads them all together', async () => {
    open(true);
    fireEvent.change(screen.getByTestId('scan-file-input'), { target: { files: [img('a.jpg'), pdf('b.pdf')] } });
    await waitFor(() => expect(screen.getAllByTestId('scan-tray-page')).toHaveLength(2));
    expect(enqueueScan).not.toHaveBeenCalled();

    fireEvent.change(screen.getByTestId('scan-file-input'), { target: { files: [img('c.jpg'), img('d.jpg')] } });
    await waitFor(() => expect(screen.getAllByTestId('scan-tray-page')).toHaveLength(4));

    fireEvent.click(screen.getByLabelText('Remove document 4'));
    expect(screen.getAllByTestId('scan-tray-page')).toHaveLength(3);

    fireEvent.click(screen.getByRole('button', { name: /Read 3 documents and align/ }));
    await waitFor(() => expect(enqueueScan).toHaveBeenCalledTimes(1));
    const arg = enqueueScan.mock.calls[0][0];
    expect(arg.mode).toBe('merge');
    expect(arg.sources).toHaveLength(3);
    expect(arg.target).toBe('progress_note');

    expect(await screen.findByTestId('aligned-banner')).toHaveTextContent('Read from 3 documents');
  });

  it('one document in the tray is read the ordinary way', async () => {
    open(true);
    fireEvent.change(screen.getByTestId('scan-file-input'), { target: { files: [img('a.jpg')] } });
    fireEvent.click(await screen.findByRole('button', { name: /Read 1 document$/ }));
    await waitFor(() => expect(enqueueScan).toHaveBeenCalledTimes(1));
    expect(enqueueScan.mock.calls[0][0].mode).toBeUndefined(); // default: structured
    expect(enqueueScan.mock.calls[0][0].source).toBeInstanceOf(File);
  });

  it('without multiDocument an upload is read at once, as before', async () => {
    open(false);
    fireEvent.change(screen.getByTestId('scan-file-input'), { target: { files: [pdf('a.pdf')] } });
    await waitFor(() => expect(enqueueScan).toHaveBeenCalledTimes(1));
    expect(enqueueScan.mock.calls[0][0].sources).toBeUndefined();
    expect(screen.queryByTestId('scan-tray')).toBeNull();
  });
});
