"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};
const useIsClient = () =>
  useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

export default function AdBanner({
  slot = "default",
  className = "",
  format = "auto",
}) {
  const isClient = useIsClient();
  const adRef = useRef(null);
  const pushed = useRef(false);

  useEffect(() => {
    if (!isClient || pushed.current) return;
    const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
    if (adsenseId && adRef.current && typeof window !== "undefined") {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
        pushed.current = true;
      } catch {}
    }
  }, [isClient]);

  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;

  if (isClient && adsenseId) {
    return (
      <div
        className={`ad-container ${className}`}
        data-ad-slot={slot}
        role="complementary"
        aria-label="Advertisement"
      >
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: "block", width: "100%", minHeight: "90px" }}
          data-ad-client={adsenseId}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`ad-container ${className}`}
      data-ad-slot={slot}
      role="complementary"
      aria-label="Advertisement"
    >
      <div className="flex flex-col items-center justify-center gap-2 py-5">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-md bg-violet-500/10 flex items-center justify-center">
            <svg
              width="8"
              height="8"
              fill="none"
              stroke="rgba(139,92,246,0.3)"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
          </div>
          <span className="ad-label">Advertisement</span>
        </div>
      </div>
    </div>
  );
}
