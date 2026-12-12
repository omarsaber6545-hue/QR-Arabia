import React, { useEffect, useRef, useState } from 'react';
import { Language } from '../types/qr';

interface BaseAdProps {
  lang: Language;
  slotId: string;
  labelAr?: string;
  labelEn?: string;
  className?: string;
}

interface ScriptAdSlotProps extends BaseAdProps {
  src: string;
}

interface NativeAdSlotProps extends BaseAdProps {
  src: string;
  containerId: string;
}

export interface AtOptionsConfig {
  key: string;
  format: 'iframe';
  height: number;
  width: number;
  params: Record<string, unknown>;
}

interface AtOptionsAdSlotProps extends BaseAdProps {
  src: string;
  adKey: string;
  width: number;
  height: number;
}

// Serialize window.atOptions assignments so concurrent banners do not overwrite each other.
let atOptionsQueue: Promise<void> = Promise.resolve();

function enqueueAtOptionsTask(task: () => Promise<void>): Promise<void> {
  const next = atOptionsQueue.then(task, task);
  atOptionsQueue = next.catch(() => {});
  return next;
}

const AdPlaceholder: React.FC<{
  lang: Language;
  slotLabel: string;
  detail: string;
}> = ({ lang, slotLabel, detail }) => (
  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
    <span className="text-xs font-semibold text-slate-300">
      {lang === 'ar' ? `مساحة إعلانية نشطة (${slotLabel})` : `Active Ad Slot (${slotLabel})`}
    </span>
    <span className="text-[11px] text-slate-500 mt-0.5 font-mono truncate max-w-full">
      {detail}
    </span>
  </div>
);

/**
 * Visible ad slot that renders an "إعلان" header above the slot
 * and injects a standalone ad script into the container.
 */
export const ScriptAdSlot: React.FC<ScriptAdSlotProps> = ({
  lang,
  src,
  slotId,
  labelAr = 'إعلان',
  labelEn = 'Advertisement',
  className = 'w-full max-w-4xl mx-auto my-4 px-4',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasVisibleAd, setHasVisibleAd] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let observer: MutationObserver | null = null;

    const timer = window.setTimeout(() => {
      if (cancelled || !container.isConnected) return;

      container.innerHTML = '';

      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute('data-ad-slot', slotId);
      script.src = src;
      container.appendChild(script);

      observer = new MutationObserver(() => {
        if (container.querySelector('iframe, img, a, ins, div, object, embed')) {
          setHasVisibleAd(true);
        }
      });

      observer.observe(container, { childList: true, subtree: true });
    }, 50);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer?.disconnect();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [src, slotId]);

  return (
    <section
      aria-label={lang === 'ar' ? labelAr : labelEn}
      className={className}
    >
      <div className="flex flex-col items-center">
        <span className="text-sm font-bold text-emerald-400 mb-2 tracking-wide">
          {lang === 'ar' ? labelAr : labelEn}
        </span>

        <div className="relative w-full min-h-[100px] rounded-2xl bg-slate-900/70 border border-slate-700/80 p-3 flex items-center justify-center overflow-hidden">
          <div
            ref={containerRef}
            className="w-full flex items-center justify-center"
          />

          {!hasVisibleAd && (
            <AdPlaceholder lang={lang} slotLabel={slotId} detail={src} />
          )}
        </div>
      </div>
    </section>
  );
};

/**
 * Native banner ad slot that renders the required target container div
 * and injects its async high-priority script.
 */
export const NativeAdSlot: React.FC<NativeAdSlotProps> = ({
  lang,
  src,
  containerId,
  slotId,
  labelAr = 'إعلان',
  labelEn = 'Advertisement',
  className = 'w-full max-w-5xl mx-auto my-6',
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [hasVisibleAd, setHasVisibleAd] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    let cancelled = false;
    let observer: MutationObserver | null = null;

    const timer = window.setTimeout(() => {
      if (cancelled || !wrapper.isConnected) return;

      const adContainer = wrapper.querySelector(`#${CSS.escape(containerId)}`);
      if (!adContainer) return;
      adContainer.innerHTML = '';

      const existing = wrapper.querySelector(`script[data-ad-slot="${slotId}"]`);
      if (existing) existing.remove();

      const script = document.createElement('script');
      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.setAttribute('data-cfasync', 'false');
      script.setAttribute('data-ad-slot', slotId);
      script.src = src;
      wrapper.appendChild(script);

      observer = new MutationObserver(() => {
        if (adContainer.childElementCount > 0 || adContainer.textContent?.trim()) {
          setHasVisibleAd(true);
        }
      });

      observer.observe(adContainer, { childList: true, subtree: true });
    }, 50);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [src, containerId, slotId]);

  return (
    <section
      aria-label={lang === 'ar' ? labelAr : labelEn}
      className={className}
    >
      <div className="flex flex-col items-center">
        <span className="text-xs font-bold text-emerald-400 mb-2 tracking-wide">
          {lang === 'ar' ? labelAr : labelEn}
        </span>

        <div
          ref={wrapperRef}
          className="relative w-full min-h-[120px] rounded-2xl bg-slate-900/70 border border-slate-800 p-3 flex items-center justify-center overflow-hidden"
        >
          <div id={containerId} className="w-full flex items-center justify-center" />
          {!hasVisibleAd && (
            <AdPlaceholder lang={lang} slotLabel="Native" detail={src} />
          )}
        </div>
      </div>
    </section>
  );
};

/**
 * Iframe banner slot using global window.atOptions.
 * Loads scripts sequentially through a shared queue so multiple slots never collide.
 */
export const AtOptionsAdSlot: React.FC<AtOptionsAdSlotProps> = ({
  lang,
  src,
  adKey,
  width,
  height,
  slotId,
  labelAr = 'إعلان',
  labelEn = 'Advertisement',
  className = 'w-full flex justify-center',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hasVisibleAd, setHasVisibleAd] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let cancelled = false;
    let observer: MutationObserver | null = null;

    const timer = window.setTimeout(() => {
      if (cancelled || !container.isConnected) return;

      enqueueAtOptionsTask(
        () =>
          new Promise<void>((resolve) => {
            if (cancelled || !container.isConnected) {
              resolve();
              return;
            }

            container.innerHTML = '';

            (window as unknown as { atOptions?: AtOptionsConfig }).atOptions = {
              key: adKey,
              format: 'iframe',
              height,
              width,
              params: {},
            };

            observer = new MutationObserver(() => {
              if (container.querySelector('iframe, img, a, ins, div, object, embed')) {
                setHasVisibleAd(true);
              }
            });
            observer.observe(container, { childList: true, subtree: true });

            const script = document.createElement('script');
            script.type = 'text/javascript';
            script.setAttribute('data-cfasync', 'false');
            script.setAttribute('data-ad-slot', slotId);
            script.src = src;

            let settled = false;
            const finish = () => {
              if (!settled) {
                settled = true;
                window.clearTimeout(fallbackTimer);
                resolve();
              }
            };

            const fallbackTimer = window.setTimeout(finish, 5000);
            script.onload = finish;
            script.onerror = finish;

            container.appendChild(script);
          })
      );
    }, 50);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      observer?.disconnect();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, [src, adKey, width, height, slotId]);

  return (
    <section
      aria-label={lang === 'ar' ? labelAr : labelEn}
      className={className}
    >
      <div className="flex flex-col items-center max-w-full">
        <span className="text-[11px] font-bold text-emerald-400 mb-1.5 tracking-wide">
          {lang === 'ar' ? labelAr : labelEn}
        </span>

        <div className="max-w-full overflow-x-auto rounded-2xl bg-slate-900/70 border border-slate-800 p-2">
          <div
            className="relative flex items-center justify-center overflow-hidden rounded-xl bg-slate-950/50"
            style={{ width: `${width}px`, height: `${height}px` }}
          >
            <div
              ref={containerRef}
              className="w-full h-full flex items-center justify-center"
            />
            {!hasVisibleAd && (
              <AdPlaceholder
                lang={lang}
                slotLabel={`${width}x${height}`}
                detail={adKey}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
