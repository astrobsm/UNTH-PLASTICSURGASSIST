import React, { useEffect, useState } from 'react';
import { scanPageBlob } from '../../services/scanQueue';
import { resolveWoundImageUrl } from '../../services/woundImageSync';

/**
 * A scanned page: from this device if it is here, otherwise from the server
 * (another device's scan). PDFs open in a new tab rather than inline.
 */
const ScanPageImage: React.FC<{ pageRef: string; className?: string; alt?: string }> = ({ pageRef, className = '', alt = 'Scanned page' }) => {
  const [url, setUrl] = useState<string | null>(null);
  const [mime, setMime] = useState('image/jpeg');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let off = false;
    let made: string | null = null;
    (async () => {
      const blob = await scanPageBlob(pageRef);
      if (blob) {
        made = URL.createObjectURL(blob);
        if (!off) { setUrl(made); setMime(blob.type || 'image/jpeg'); }
        return;
      }
      const remote = await resolveWoundImageUrl(pageRef, { kind: 'scan' } as any).catch(() => null);
      if (off) return;
      if (remote) setUrl(remote); else setFailed(true);
    })();
    return () => { off = true; if (made) URL.revokeObjectURL(made); };
  }, [pageRef]);

  if (failed) return <div className={`flex items-center justify-center bg-gray-100 text-xs text-gray-500 p-4 ${className}`}>Page not uploaded yet — it is on the device that scanned it.</div>;
  if (!url) return <div className={`bg-gray-100 animate-pulse ${className}`} />;
  if (mime === 'application/pdf') return <a href={url} target="_blank" rel="noreferrer" className="text-sm text-primary-700 underline">Open scanned PDF</a>;
  return (
    <a href={url} target="_blank" rel="noreferrer" title="Open full size">
      <img src={url} alt={alt} className={`object-contain bg-gray-50 ${className}`} />
    </a>
  );
};

export default ScanPageImage;
