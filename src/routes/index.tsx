import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ScaledSlide } from "@/components/deck/ScaledSlide";
import { getSlides } from "@/components/deck/slides";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { slide?: number } => ({ slide: Number(s["slide"] ?? 1) || 1 }),
  head: () => ({
    meta: [
      { title: "Ética no dia a dia — apresentação interativa" },
      { name: "description", content: "Slides e dinâmicas gamificadas sobre ética no trabalho." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,700;1,500&family=Inter:wght@400;600;700&display=swap" },
    ],
  }),
  component: Deck,
});

function Deck() {
  const { slide = 1 } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const [points, setPoints] = useState(0);
  const [grid, setGrid] = useState(false);
  const slides = getSlides(points);
  const total = slides.length;
  const idx = Math.min(Math.max(slide, 1), total) - 1;
  const cur = () => slides[idx]!;
  const go = (n: number) => navigate({ search: { slide: Math.min(Math.max(n, 0), total - 1) + 1 }, replace: true });
  const touch = useRef<number | null>(null);

  useEffect(() => {
    document.title = `${idx + 1}/${total} — ${cur().title}`;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setGrid(false); return; }
      if (e.key === "g" || e.key === "G") { setGrid(v => !v); return; }
      if (grid) return;
      if (["ArrowRight", "PageDown"].includes(e.key)) go(idx + 1);
      if (["ArrowLeft", "PageUp"].includes(e.key)) go(idx - 1);
      if (e.key === "F5" || e.key === "f") { e.preventDefault(); void document.documentElement.requestFullscreen?.(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  return (
    <div className="relative flex h-screen flex-col bg-[oklch(0.14_0.03_265)] text-white"
      onTouchStart={e => (touch.current = e.touches[0]!.clientX)}
      onTouchEnd={e => { if (touch.current === null) return; const dx = e.changedTouches[0]!.clientX - touch.current; if (Math.abs(dx) > 50) go(dx < 0 ? idx + 1 : idx - 1); touch.current = null; }}>
      <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 text-sm">
        <span className="font-semibold">Ética no dia a dia</span>
        <div className="flex items-center gap-3">
          <button onClick={() => setGrid(v => !v)} className="rounded-full bg-white/10 px-4 py-1 hover:bg-white/20" aria-label="Ver todos os slides">🗂️ Todos os slides</button>
          <Link to="/print" className="rounded-full bg-white/10 px-4 py-1 hover:bg-white/20">🖨️ Exportar PDF</Link>
          <span className="rounded-full bg-amber-400 px-4 py-1 font-bold text-slate-900" aria-label="Pontos da turma">🏆 {points} pts</span>
          <button onClick={() => void document.documentElement.requestFullscreen?.()} className="rounded-full bg-white/10 px-4 py-1 hover:bg-white/20">Apresentar</button>
        </div>
      </header>

      <main className="min-h-0 grow px-4"><ScaledSlide>{cur().render({ addPoints: n => setPoints(p => p + n) })}</ScaledSlide></main>

      <footer className="flex items-center justify-center gap-4 py-3 text-sm">
        <button onClick={() => go(idx - 1)} disabled={idx === 0} className="rounded-full bg-white/10 px-4 py-1 disabled:opacity-30">← Anterior</button>
        <span className="tabular-nums">{idx + 1} / {total}</span>
        <button onClick={() => go(idx + 1)} disabled={idx === total - 1} className="rounded-full bg-white/10 px-4 py-1 disabled:opacity-30">Próximo →</button>
      </footer>

      {grid && (
        <div className="absolute inset-0 z-20 overflow-y-auto bg-[oklch(0.14_0.03_265)]/97 p-8 backdrop-blur-sm" onClick={() => setGrid(false)}>
          <div className="mx-auto max-w-[1400px]">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Todos os slides — clique para abrir</h2>
              <button onClick={() => setGrid(false)} className="rounded-full bg-white/10 px-4 py-1 hover:bg-white/20">Fechar ✕</button>
            </div>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-3" onClick={e => e.stopPropagation()}>
              {slides.map((s, i) => (
                <div key={`${s.title}-${String(i)}`} role="button" tabIndex={0}
                  onClick={() => { go(i); setGrid(false); }}
                  onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(i); setGrid(false); } }}
                  className={`group cursor-pointer overflow-hidden rounded-2xl border-2 text-left transition-colors ${i === idx ? "border-amber-400" : "border-white/10 hover:border-white/40"}`}>
                  <div className="pointer-events-none aspect-video w-full overflow-hidden bg-black">
                    <ScaledSlide>{s.render({ addPoints: () => {} })}</ScaledSlide>
                  </div>
                  <div className="flex items-center gap-2 px-4 py-2 text-sm">
                    <span className="tabular-nums opacity-60">{i + 1}</span>
                    <span className="truncate font-medium">{s.title}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
