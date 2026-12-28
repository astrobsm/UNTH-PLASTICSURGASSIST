/**
 * The stamp shown with every patient photograph: when it was taken, the body
 * site, the place, and the GPS position (a map link, opened only on a tap).
 */
import { Clock, MapPin, Navigation } from 'lucide-react';
import { formatGps, formatWhen, mapLink } from '../../services/photoLocation';

export interface StampFields {
  capturedAt: string | null | undefined;
  bodySite?: string | null;
  place?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  accuracyM?: number | null;
}

export function PhotoStamp({ p, compact, className = '' }: { p: StampFields; compact?: boolean; className?: string }) {
  const gps = formatGps(p.latitude, p.longitude, p.accuracyM);
  if (compact) {
    return (
      <div className={`text-[11px] leading-tight ${className}`} data-testid="photo-stamp">
        <div className="font-medium text-gray-800">{formatWhen(p.capturedAt)}</div>
        <div className="truncate text-gray-600">{p.bodySite || 'Site not recorded'}</div>
        <div className="truncate text-gray-500">{p.place || 'Place not recorded'}{gps ? ' · GPS' : ''}</div>
      </div>
    );
  }
  return (
    <div className={`space-y-0.5 text-xs ${className}`} data-testid="photo-stamp">
      <div className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 shrink-0" />{formatWhen(p.capturedAt)}</div>
      <div className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5 shrink-0" />
        {p.bodySite || 'Body site not recorded'} · {p.place || 'Place not recorded'}
      </div>
      {gps && p.latitude != null && p.longitude != null && (
        <a className="flex items-center gap-1 underline" href={mapLink(p.latitude, p.longitude)} target="_blank" rel="noopener noreferrer">
          <Navigation className="h-3.5 w-3.5 shrink-0" />{gps}
        </a>
      )}
    </div>
  );
}
