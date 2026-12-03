import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { getSlides } from "@/components/deck/slides";

export const Route = createFileRoute("/print")({
  head: () => ({
    meta: [
      { title: "Ética no dia a dia — slides para imprimir ou salvar em PDF" },
      { name: "description", content: "Todos os slides da apresentação sobre ética, um por página, prontos para imprimir ou salvar em PDF." },
      { property: "og:title", content: "Ética no dia a dia — slides para imprimir" },
      { property: "og:description", content: "Todos os slides da apresentação sobre ética, um por página." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,500;0,700;1,500&family=Inter:wght@400;600;700&display=swap" },
    ],
  }),
  component: PrintDeck,
});

function PrintDeck() {
  const slides = getSlides(0);

  useEffect(() => {
    const t = setTimeout(() => window.print(), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="print-deck">
      <div className="no-print fixed left-0 right-0 top-0 z-10 bg-amber-400 px-6 py-3 text-center text-sm font-semibold text-slate-900">
        Na caixa de impressão, escolha <strong>“Salvar como PDF”</strong> como destino.
        <a href="/" className="ml-4 underline">Voltar à apresentação</a>
      </div>
      {slides.map((s, i) => (
        <div key={`${s.title}-${String(i)}`} className="print-page">
          {s.render({ addPoints: () => {} })}
        </div>
      ))}
    </div>
  );
}
