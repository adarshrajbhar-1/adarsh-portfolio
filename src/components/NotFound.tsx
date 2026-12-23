import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundProps {
  onBackHome: () => void;
}

export function NotFound({ onBackHome }: NotFoundProps) {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#06050a] px-4 text-center">
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-80 w-80 rounded-full bg-purple-700/20 blur-[120px]" />

      <div className="relative z-10 max-w-lg rounded-3xl glass-card-gold p-8 sm:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-400/35 bg-purple-950/60 text-amber-300">
          <Compass className="h-8 w-8" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-300/90">
          Error 404
        </p>
        <h1 className="mt-3 font-display text-5xl sm:text-6xl font-bold text-gold-gradient">
          Page Not Found
        </h1>
        <p className="mt-4 text-slate-300/85 leading-relaxed">
          The page or route you&apos;re looking for doesn&apos;t exist or has been moved.
          Return to Adarsh Rajbhar&apos;s portfolio to explore projects and services.
        </p>
        <button
          type="button"
          onClick={onBackHome}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d4af37] to-[#f3d97d] px-6 py-3 text-sm font-semibold text-[#08060d] shadow-[0_0_24px_rgba(212,175,55,0.35)] transition-transform hover:scale-105 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </button>
      </div>
    </main>
  );
}
