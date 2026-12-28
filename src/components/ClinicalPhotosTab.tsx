import React, { useCallback, useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Camera, Image, Trash2, Upload, X } from 'lucide-react';
import { DocumenterLink, ConsultantCommentSection } from './ClinicalInteractionComponents';
import {
  addClinicalPhoto, deleteClinicalPhoto, listClinicalPhotos, migrateLegacyPhotos, photoUrl, setCaption, uploadPending,
  type ClinicalPhoto,
} from '../services/clinicalPhotoService';
import { ClaudeWoundReviewButton } from './wound/ClaudeWoundReview';
import { photoSnapshot } from '../utils/commentSnapshot';
import type { ReviewPhoto } from '../services/woundAiReviewService';
import { capturedAtOf } from '../services/photoLocation';
import { setPhotoLocation } from '../services/patientPhotos';
import { PhotoStamp } from './photos/PhotoStamp';
import { PhotoLocationFields, initialLocation, type LocationDraft } from './photos/PhotoLocationFields';

/** Clinical photographs live in the wound-image store, so the review reads them by the same ref. */
const reviewPhoto = (p: ClinicalPhoto): ReviewPhoto => ({ src: `/wound-images?ref=${encodeURIComponent(p.ref)}`, captured_at: p.capturedAt || null, label: p.caption || null });
const captions = (ps: ClinicalPhoto[]) => ps.map(p => p.caption).filter(Boolean).join('; ') || null;

/**
 * Clinical photographs — on every device. Saved on this device at once, then
 * uploaded (the wound-photograph queue); other devices list them from the
 * server and download each once. See services/clinicalPhotoService.ts.
 */
const PhotoThumb: React.FC<{ photo: ClinicalPhoto; className?: string; onClick?: () => void }> = ({ photo, className, onClick }) => {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    let made: string | null = null;
    photoUrl(photo.ref, { caption: photo.caption }).then((u) => {
      if (!live) { if (u?.startsWith('blob:')) URL.revokeObjectURL(u); return; }
      made = u;
      if (u) setUrl(u); else setFailed(true);
    });
    return () => { live = false; if (made?.startsWith('blob:')) URL.revokeObjectURL(made); };
  }, [photo.ref]);
  if (url) return <img src={url} alt={photo.caption || 'Clinical photograph'} className={className} onClick={onClick} />;
  return (
    <div className={`${className} flex items-center justify-center bg-gray-100 text-xs text-gray-500`} onClick={onClick}>
      {failed ? 'Not available offline' : 'Loading…'}
    </div>
  );
};

export const ClinicalPhotosTab: React.FC<{ patientId: string; hospitalNumber: string; patientName: string; userName: string }> = ({ patientId, hospitalNumber, patientName, userName }) => {
  const [photos, setPhotos] = useState<ClinicalPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  // Where the next photographs are taken: saved with each one (with the time, and GPS when allowed).
  const [where, setWhere] = useState<LocationDraft>(() => initialLocation());

  const loadPhotos = useCallback(async () => {
    try {
      // Photographs saved the old way (this device only) join the upload queue.
      const moved = await migrateLegacyPhotos(patientId);
      if (moved) toast.success(`${moved} photograph${moved === 1 ? '' : 's'} on this device will now be shared with other devices`);
      await uploadPending();
      setPhotos(await listClinicalPhotos(patientId));
    } catch (e) {
      console.error('Clinical photos:', e);
    } finally {
      setLoading(false);
    }
  }, [patientId]);

  useEffect(() => {
    setLoading(true);
    void loadPhotos();
    const onOnline = () => { void loadPhotos(); };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [loadPhotos]);

  const compressImage = (file: File): Promise<{ blob: Blob; width: number; height: number }> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (e) => {
        const img = new window.Image();
        img.onerror = reject;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const MAX_SIZE = 1600;
          let w = img.width, h = img.height;
          if (w > h) { if (w > MAX_SIZE) { h *= MAX_SIZE / w; w = MAX_SIZE; } }
          else { if (h > MAX_SIZE) { w *= MAX_SIZE / h; h = MAX_SIZE; } }
          canvas.width = Math.round(w);
          canvas.height = Math.round(h);
          canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((b) => (b ? resolve({ blob: b, width: canvas.width, height: canvas.height }) : reject(new Error('Could not read the image'))), 'image/jpeg', 0.82);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || !files.length) return;
    for (const file of Array.from(files)) {
      try {
        // The file's own time: a gallery photo keeps when it was taken, a new one is now.
        const capturedAt = capturedAtOf(file);
        const img = await compressImage(file);
        const caption = prompt('Enter a caption/description for this photo:') || '';
        await addClinicalPhoto(patientId, { ...img, caption, takenBy: userName, capturedAt, bodySite: where.bodySite || null, place: where.place || null });
      } catch {
        toast.error(`Could not save ${file.name}`);
      }
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
    if (cameraInputRef.current) cameraInputRef.current.value = '';
    setPhotos(await listClinicalPhotos(patientId));
    // The upload runs in the background; refresh once it has had a moment.
    setTimeout(() => { void loadPhotos(); }, 4000);
  };

  const deletePhoto = async (ref: string) => {
    if (!confirm('Delete this photo? It will be removed on every device.')) return;
    try {
      await deleteClinicalPhoto(ref);
      setSelectedPhoto(null);
      setPhotos(await listClinicalPhotos(patientId));
    } catch {
      toast.error('Could not delete the photo');
    }
  };

  const editCaption = async (photo: ClinicalPhoto) => {
    const caption = prompt('Caption for this photo:', photo.caption);
    if (caption == null) return;
    try {
      await setCaption(photo.ref, caption);
      setPhotos(await listClinicalPhotos(patientId));
    } catch {
      toast.error('Could not change the caption');
    }
  };

  const editLocation = async (photo: ClinicalPhoto) => {
    const bodySite = prompt('Body site of this photograph (e.g. Left heel):', photo.bodySite || '');
    if (bodySite == null) return;
    const place = prompt('Where it was taken (ward, clinic or theatre):', photo.place || '');
    if (place == null) return;
    try {
      await setPhotoLocation(photo.ref, { bodySite, place });
      setPhotos(await listClinicalPhotos(patientId));
    } catch {
      toast.error('Could not change the location');
    }
  };

  const waiting = photos.filter((p) => !p.shared).length;

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold text-gray-900">Clinical Photographs</h3>
          <div className="flex flex-wrap gap-2">
            <ClaudeWoundReviewButton patientId={patientId} photos={photos.map(reviewPhoto)} context={{ captions: captions(photos) }}
              title="Claude reviews the wound in these photographs: characteristics, differential diagnosis and a holistic plan, for you to edit and approve" />
            <button onClick={() => cameraInputRef.current?.click()} className="flex items-center gap-1 px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700">
              <Camera className="w-4 h-4" /> Take Photo
            </button>
            <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
              <Upload className="w-4 h-4" /> Upload
            </button>
          </div>
          <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={e => handleFiles(e.target.files)} aria-label="Upload photos" />
          <input ref={cameraInputRef} type="file" accept="image/*" capture="environment" multiple className="hidden" onChange={e => handleFiles(e.target.files)} aria-label="Capture photo" />
        </div>

        <div className="mx-4 mt-3">
          <PhotoLocationFields value={where} onChange={setWhere} />
          <p className="mt-1 text-[11px] text-gray-500">Saved with each photograph you take or upload, with its date and time.</p>
        </div>

        {waiting > 0 && (
          <p className="mx-4 mt-3 rounded-md bg-amber-50 px-3 py-2 text-xs text-amber-900">
            {waiting} photograph{waiting === 1 ? ' is' : 's are'} on this device only so far — {waiting === 1 ? 'it uploads' : 'they upload'} automatically when there is a connection.
          </p>
        )}

        <div className="p-4">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">{[0, 1, 2, 3].map(i => <div key={i} className="h-44 rounded-lg bg-gray-100 animate-pulse" />)}</div>
          ) : photos.length === 0 ? (
            <div className="text-center py-8"><Image className="w-10 h-10 text-gray-300 mx-auto mb-2" /><p className="text-gray-500">No clinical photographs yet</p></div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {photos.map(photo => (
                <div key={photo.ref} data-testid="clinical-photo" className="relative group border border-gray-200 rounded-lg overflow-hidden">
                  <PhotoThumb photo={photo} className="w-full h-32 object-cover cursor-pointer" onClick={() => setSelectedPhoto(photo.ref)} />
                  <div className="p-2">
                    <button type="button" onClick={() => editCaption(photo)} className="block w-full text-left text-xs text-gray-800 font-medium truncate hover:underline" title="Edit caption">{photo.caption || 'No caption'}</button>
                    <button type="button" onClick={() => editLocation(photo)} className="block w-full text-left hover:underline" title="Edit body site and place">
                      <PhotoStamp p={photo} compact />
                    </button>
                    {photo.takenBy && <p className="text-xs text-gray-400">By: <DocumenterLink
                      authorName={photo.takenBy}
                      patientName={patientName}
                      patientHospitalNumber={hospitalNumber}
                      context={`Clinical photo from ${new Date(photo.capturedAt).toLocaleDateString()}`}
                    /></p>}
                    <p className={`text-[11px] ${photo.shared ? 'text-emerald-700' : 'text-amber-700'}`}>{photo.shared ? 'On all devices' : 'This device only — uploading'}</p>
                  </div>
                  <button onClick={() => deletePhoto(photo.ref)} className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity" aria-label="Delete photo">
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4" onClick={() => setSelectedPhoto(null)}>
          <div className="relative max-w-3xl w-full" onClick={e => e.stopPropagation()}>
            <button onClick={() => setSelectedPhoto(null)} className="absolute -top-10 right-0 text-white" aria-label="Close lightbox"><X className="w-6 h-6" /></button>
            {(() => {
              const photo = photos.find(p => p.ref === selectedPhoto);
              return photo ? (
                <div>
                  <PhotoThumb photo={photo} className="w-full rounded-lg" />
                  <div className="mt-2 text-white text-sm">
                    <p className="font-medium">{photo.caption}</p>
                    <PhotoStamp p={photo} className="my-1 text-gray-200" />
                    <button type="button" onClick={() => editLocation(photo)} className="text-xs text-teal-300 underline">Edit body site / place</button>
                    <p className="text-gray-300">{photo.takenBy ? <>By: <DocumenterLink
                      authorName={photo.takenBy}
                      patientName={patientName}
                      patientHospitalNumber={hospitalNumber}
                      context={`Clinical photo from ${new Date(photo.capturedAt).toLocaleDateString()}`}
                    /></> : null}</p>
                  </div>
                  <div className="mt-2">
                    <ClaudeWoundReviewButton patientId={patientId} label="Claude review this photograph" photos={[reviewPhoto(photo)]} context={{ caption: photo.caption || null }} />
                  </div>
                  <div className="mt-2">
                    <ConsultantCommentSection entityType="clinical_image" entityId={photo.ref} patientName={patientName}
                      context={{ patientId, hospitalNumber, submitterName: photo.takenBy || null, snapshot: photoSnapshot(photo) }} />
                  </div>
                </div>
              ) : null;
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default ClinicalPhotosTab;
