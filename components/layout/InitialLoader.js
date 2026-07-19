"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function InitialLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-green-dark">
      <div className="flex flex-col items-center gap-5 px-6 text-center">
        <div className="relative flex items-center justify-center">
          <Image
            src="/velzon-green.png"
            alt="Velzon loading"
            width={360}
            height={160}
            className="loader-image relative z-10 h-auto w-[min(85vw,22rem)] object-contain"
            priority
            unoptimized
          />
        </div>

        <div className="w-56 overflow-hidden rounded-full bg-green-mid">
          <div className="loader-bar-fill h-2 rounded-full bg-gradient-gold" />
        </div>

        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-gold">
          Confidence | Growth | Trust
        </p>
      </div>
    </div>
  );
}
