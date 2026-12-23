import { useEffect, useState } from 'react';

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setFading(true), 550);
    const removeTimer = window.setTimeout(() => setVisible(false), 900);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#06050a] transition-opacity duration-350 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex items-center justify-center">
        <div className="h-24 w-24 rounded-full border border-purple-500/30 border-t-amber-400 animate-spin" />
        <div className="absolute flex h-16 w-16 items-center justify-center rounded-2xl bg-[#120e21] border border-amber-400/40 shadow-[0_0_30px_rgba(212,175,55,0.25)]">
          <span className="font-display text-2xl font-bold text-gold-gradient">AR</span>
        </div>
      </div>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.3em] text-amber-300/80">
        Adarsh Rajbhar
      </p>
    </div>
  );
}
