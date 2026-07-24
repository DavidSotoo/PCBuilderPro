import { useRef } from 'react';
import Builder from './pages/Builder';

function App() {
  // Ref para acceder al manejador de PDF desde el nav
  const downloadPDFRef = useRef(null);

  return (
    <div className="min-h-screen">

      {/* ── Top Nav ─────────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 glass-panel border-b border-[var(--color-border)]">
        <div className="max-w-[1440px] mx-auto px-8 py-4 flex items-center justify-between">

          {/* Logo */}
          <div
            className="text-xl font-black tracking-tighter text-[var(--color-text)]"
            style={{ fontFamily: 'var(--font-sans)' }}
          >
            PCBuilderPro
            <span className="text-[var(--color-neon)] neon-text-glow">.</span>
          </div>

          {/* Nav link — única sección real */}
          <nav className="hidden md:flex items-center">
            <span
              className="text-[var(--color-neon)] font-semibold border-b-2 pb-0.5 neon-text-glow"
              style={{ borderColor: 'var(--color-neon)' }}
            >
              Build Guide
            </span>
          </nav>

          {/* CTA — Generar PDF */}
          <button
            onClick={() => downloadPDFRef.current?.()}
            className="flex items-center gap-2 px-5 py-2 font-bold text-sm rounded-lg transition-all duration-200
              bg-[var(--color-neon)] text-[#053900]
              hover:scale-95 active:scale-90
              neon-glow"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Generar PDF
          </button>
        </div>
      </header>

      {/* ── Main Content ─────────────────────────────────────────────── */}
      <main>
        <Builder downloadPDFRef={downloadPDFRef} />
      </main>

      {/* ── Footer ───────────────────────────────────────────────────── */}
      <footer className="max-w-[1440px] mx-auto px-8 py-10 mt-12 border-t border-[var(--color-border)] text-center">
        <div className="flex flex-col items-center gap-2">
          <div className="text-lg font-black tracking-tighter text-[var(--color-text-dim)]">
            PCBuilderPro
            <span className="text-[var(--color-neon)] opacity-40">.</span>
          </div>
          <p className="text-xs text-[var(--color-text-muted)] opacity-60 font-mono">
            Precision engineered for the elite PC builder community. © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
