import React, { useEffect, useRef } from 'react';
import {
  isValidAdSensePublisherId,
  normalizeAdSenseSlotId,
} from '../utils/adsense';

interface AdSenseSlotProps {
  enabled?: boolean;
  publisherId?: string;
  slotId?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal';
  className?: string;
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  enabled,
  publisherId,
  slotId,
  format = 'auto',
  className = '',
}) => {
  const insRef = useRef<HTMLModElement | null>(null);
  const validPub = isValidAdSensePublisherId(publisherId)
    ? publisherId!.trim()
    : '';
  const validSlot = normalizeAdSenseSlotId(slotId);

  useEffect(() => {
    if (!enabled || !validPub || !validSlot || !insRef.current) return;
    if (insRef.current.getAttribute('data-adsbygoogle-status')) return;
    try {
      const win = window as unknown as { adsbygoogle?: unknown[] };
      win.adsbygoogle = win.adsbygoogle || [];
      win.adsbygoogle.push({});
    } catch {
      // ignore adblocker or script-loading interruptions
    }
  }, [enabled, validPub, validSlot]);

  if (!enabled || !validPub || !validSlot) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 rounded-xl border border-stone-200/80 bg-[#F5F2EB]/60 px-4 py-3 text-center ${className}`}
    >
      <div className="mb-2 text-[10px] font-medium uppercase tracking-widest text-stone-400">
        Advertisement
      </div>
      <div className="min-h-[90px] flex items-center justify-center overflow-hidden">
        <ins
          ref={insRef}
          className="adsbygoogle block w-full"
          style={{ display: 'block' }}
          data-ad-client={validPub}
          data-ad-slot={validSlot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
};
