/**
 * Loading shapes: grey blocks with a white sweep (transform only), which stops
 * under reduced motion. Each block is aria-hidden; wrap a group in
 * SkeletonGroup so a screen reader hears one message.
 */
import React from 'react';

export function Skeleton({ className = '', style }: { className?: string; style?: React.CSSProperties }) {
  return <span aria-hidden="true" className={`fx-skeleton ${className}`} style={style} />;
}

export function SkeletonGroup({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div role="status" aria-busy="true" aria-label={label} className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}

/** A paragraph: full lines, the last one 60 % wide. */
export function SkeletonText({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`space-y-2 ${className}`} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className="h-3.5" style={{ width: i === lines - 1 && lines > 1 ? '60%' : '100%' }} />
      ))}
    </div>
  );
}

const TITLE_W = ['62%', '48%', '70%', '55%'];
const DETAIL_W = ['40%', '52%', '34%', '46%'];

/** List rows: optional avatar, a title, a detail line and a short value on the right. */
export function SkeletonRows({ count = 4, avatar = false, className = '' }: { count?: number; avatar?: boolean; className?: string }) {
  return (
    <div className={`divide-y divide-gray-100 ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex items-center gap-3 py-3">
          {avatar && <Skeleton className="h-9 w-9 shrink-0 !rounded-full" />}
          <div className="flex-1 min-w-0 space-y-2">
            <Skeleton className="h-3.5" style={{ width: TITLE_W[i % TITLE_W.length] }} />
            <Skeleton className="h-3" style={{ width: DETAIL_W[i % DETAIL_W.length] }} />
          </div>
          <Skeleton className="h-3.5 w-12 shrink-0" />
        </div>
      ))}
    </div>
  );
}

/** Fallback while a lazily loaded page arrives. */
export function PageSkeleton() {
  return (
    <SkeletonGroup label="Loading page…" className="space-y-4 py-2">
      <Skeleton className="h-7 w-56" />
      <div className="rounded-xl bg-white p-4 shadow-sm">
        <SkeletonText lines={3} />
      </div>
      <div className="rounded-xl bg-white px-4 shadow-sm">
        <SkeletonRows count={5} avatar />
      </div>
    </SkeletonGroup>
  );
}
