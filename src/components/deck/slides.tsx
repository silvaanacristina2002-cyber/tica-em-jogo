import { useState, type ReactNode } from "react";

export type SlideProps = { addPoints: (n: number) => void };

function Layout({ children, step }: { children: ReactNode; step: string }) {
  return (
    <div className="slide-content">
      <div className="absolute inset-x-0 top-0 h-2" style={{ background: "var(--slide-accent)" }} />
      <div className="absolute left-24 top-14 slide-chrome" style={{ color: "var(--slide-muted)" }}>{step}</div>
      <div className="absolute inset-0 px-24 pb-24 pt-32">{children}</div>
    </div>
  );
}

const optColors = ["var(--slide-a)", "var(--slide-b)", "var(--slide-c)"];

function Poll({ options, addPoints }: { options: string[]; addPoints: SlideProps["addPoints"] }) {
  const [votes, setVotes] = useState(options.map(() => 0));
  const total = votes.reduce((a, b) => a + b, 0);
  return (
    <div className="flex flex-col gap-6">
      {options.map((o, i) => {
        const pct = total ? Math.round(((votes[i] ?? 0) / total) * 100) : 0;
        return (
          <button
            key={o}
            aria-label={`Votar ${String.fromCharCode(65 + i)}`}
            onClick={() => { setVotes(v => v.map((x, j) => (j === i ? x + 1 : x))); addPoints(10); }}
            className="relative flex items-center gap-8 overflow-hidden rounded-3xl px-10 py-8 text-left transition-transform active:scale-[0.99]"
            style={{ background: "var(--slide-surface)" }}
          >
            <div className="absolute inset-y-0 left-0 opacity-25 transition-all duration-500" style={{ width: `${pct}%`, background: optColors[i] }} />
            <span className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl slide-subtitle font-bold" style={{ background: optColors[i], color: "var(--slide-bg)" }}>{String.fromCharCode(65 + i)}</span>
            <span className="relative slide-body-lg grow">{o}</span>
            <span className="relative shrink-0 whitespace-nowrap slide-body font-semibold tabular-nums">{votes[i]} · {pct}%</span>
          </button>
        );
      })}
      <p className="slide-caption" style={{ color: "var(--slide-muted)" }}>
        Clique para registrar cada voto (+10 pontos para a turma). Depois pergunte: "Quem votou diferente da maioria quer explicar o raciocínio?"
      </p>
    </div>
  );
}

function CaseSlide(props: SlideProps & { n: number; title: string; text: string; options: string[] }) {
  return (
    <Layout step={`4 · Casos práticos — ${props.n} de 3`}>
      <div className="grid h-full grid-cols-[1fr_1.25fr] gap-20">
        <div className="flex flex-col justify-center">
          <div className="slide-kicker">Caso {props.n}</div>
          <h2 className="slide-serif slide-title mt-6">{props.title}</h2>
          <p className="slide-body-lg mt-10" style={{ color: "var(--slide-muted)" }}>{props.text}</p>
        </div>
        <div className="flex flex-col justify-center"><Poll options={props.options} addPoints={props.addPoints} /></div>
      </div>
    </Layout>
  );
}

function Abertura({ addPoints }: SlideProps) {
  const opts = ["Sim", "Não", "Depende"];
  const [v, setV] = useState([0, 0, 0]);
  return (
    <Layout step="1 · Abertura">
      <div className="flex h-full flex-col items-center justify-center text-center">
        <div className="slide-kicker">Uma pergunta rápida</div>
        <h1 className="slide-serif slide-title-lg mt-8 max-w-[1500px]">Você já recebeu troco a mais e ficou quieto(a)?</h1>
        <div className="mt-16 flex gap-8">
          {opts.map((o, i) => (
            <button key={o} onClick={() => { setV(x => x.map((y, j) => (j === i ? y + 1 : y))); addPoints(5); }}
              className="rounded-full px-14 py-6 slide-body-lg font-semibold" style={{ background: i === 2 ? "var(--slide-accent)" : "var(--slide-surface)", color: i === 2 ? "var(--slide-bg)" : undefined }}>
              {o} <span className="ml-3 tabular-nums opacity-70">{v[i]}</span>
            </button>
          ))}
        </div>
        <p className="slide-caption mt-10" style={{ color: "var(--slide-muted)" }}>O "depende" é o mais interessante — e é sobre ele que vamos falar hoje.</p>
      </div>
    </Layout>
  );
}

function QuemSomos() {
  const items = [["🗂️", "[Atividade 1 — substituir]"], ["🤝", "[Atividade 2 — substituir]"], ["⚖️", "[Atividade 3 — substituir]"]];
  return (
    <Layout step="2 · Quem somos">
      <div className="flex h-full flex-col justify-center">
        <div className="slide-kicker">Nossa unidade</div>
        <h2 className="slide-serif slide-title mt-6">[NOME DA UNIDADE — substituir]</h2>
        <div className="mt-16 grid grid-cols-3 gap-10">
          {items.map(([icon, t]) => (
            <div key={t} className="min-h-[260px] rounded-3xl p-10" style={{ background: "var(--slide-surface)" }}>
              <div style={{ fontSize: 80 }}>{icon}</div>
              <p className="slide-body-lg mt-6">{t}</p>
            </div>
          ))}
        </div>
        <p className="slide-body-lg mt-14 slide-serif italic" style={{ color: "var(--slide-accent)" }}>Por isso ética aqui não é teoria, é rotina.</p>
      </div>
    </Layout>
  );
}

function PequenasDecisoes() {
  const steps = ["Arredondar um número", "Deixar passar um erro", "Aceitar um \"jeitinho\"", "Já parece normal…"];
  const [shown, setShown] = useState(0);
  return (
    <Layout step="3 · Ética nas pequenas decisões">
      <div className="grid h-full grid-cols-[1fr_1fr] items-center gap-16">
        <div>
          <h2 className="slide-serif slide-title">Ninguém acorda decidindo ser antiético.</h2>
          <p className="slide-subtitle mt-8" style={{ color: "var(--slide-accent)" }}>A gente chega lá em passos pequenos.</p>
          <button onClick={() => setShown(s => (s >= steps.length ? 0 : s + 1))} className="mt-14 rounded-full px-10 py-5 slide-body font-semibold" style={{ background: "var(--slide-accent)", color: "var(--slide-bg)" }}>
            {shown >= steps.length ? "Recomeçar a escada" : "Descer mais um degrau ↓"}
          </button>
        </div>
        <div className="flex flex-col gap-5">
          {steps.map((s, i) => (
            <div key={s} className="rounded-2xl px-10 py-7 slide-body-lg transition-all duration-500"
              style={{ marginLeft: i * 70, opacity: i < shown ? 1 : 0.12, background: "var(--slide-surface)", borderLeft: `10px solid oklch(${0.8 - i * 0.08} 0.16 ${75 - i * 18})` }}>
              {i + 1}. {s}
            </div>
          ))}
          <p className="slide-caption mt-4" style={{ color: "var(--slide-muted)" }}>A primeira vez torna a segunda mais fácil.</p>
        </div>
      </div>
    </Layout>
  );
}

function TresPerguntas({ addPoints }: SlideProps) {
  const qs = [["🔦", "Transparência", "Eu me sentiria à vontade se isso fosse público?"], ["🎯", "Impacto", "Quem é afetado por essa decisão, e como?"], ["🌍", "Exemplo", "Se todo mundo agisse assim, o ambiente melhoraria ou pioraria?"]];
  const [ans, setAns] = useState<(boolean | null)[]>([null, null, null]);
  const answered = ans.every(a => a !== null);
  const fails = ans.filter(a => a === false).length;
  return (
    <Layout step="5 · Ferramenta das 3 perguntas">
      <div className="flex h-full flex-col">
        <h2 className="slide-serif slide-title">Um teste que cabe no bolso</h2>
        <p className="slide-body mt-4" style={{ color: "var(--slide-muted)" }}>Aplicando ao Caso 2: <em>arredondar o dado</em> passa no teste?</p>
        <div className="mt-12 grid grid-cols-3 gap-10">
          {qs.map(([icon, t, q], i) => (
            <div key={t} className="flex min-h-[420px] flex-col rounded-3xl p-10" style={{ background: "var(--slide-surface)" }}>
              <div style={{ fontSize: 72 }}>{icon}</div>
              <div className="slide-kicker mt-4">{i + 1}. {t}</div>
              <p className="slide-body mt-4 grow">{q}</p>
              <div className="mt-6 flex gap-4">
                {[true, false].map(val => (
                  <button key={String(val)} onClick={() => { setAns(a => a.map((x, j) => (j === i ? val : x))); addPoints(5); }}
                    className="grow rounded-2xl py-4 slide-body font-semibold"
                    style={{ background: ans[i] === val ? (val ? "var(--slide-b)" : "var(--slide-a)") : "var(--slide-bg)", color: ans[i] === val ? "var(--slide-bg)" : undefined }}>
                    {val ? "Passa" : "Incomoda"}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="slide-body-lg mt-10 text-center font-semibold" style={{ color: answered ? (fails ? "var(--slide-a)" : "var(--slide-b)") : "var(--slide-muted)" }}>
          {!answered ? "Responda as três com a turma." : fails ? `🚦 ${fails} resposta(s) incomodam: sinal para parar e pensar.` : "✅ Passou nas três perguntas."}
        </p>
      </div>
    </Layout>
  );
}

const quiz = [
  { t: "Usar a impressora do trabalho para imprimir 200 páginas pessoais.", a: "jeitinho" },
  { t: "Avisar a equipe que você cometeu um erro no relatório.", a: "etico" },
  { t: "Pedir a um colega para registrar seu ponto enquanto você chega.", a: "jeitinho" },
  { t: "Dar crédito ao colega que teve a ideia, mesmo sem ele estar presente.", a: "etico" },
];

function JogoJeitinho({ addPoints }: SlideProps) {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [hits, setHits] = useState(0);
  const done = i >= quiz.length;
  const q = quiz[Math.min(i, quiz.length - 1)]!;
  return (
    <Layout step="Jogo rápido · Ético ou jeitinho?">
      <div className="flex h-full flex-col items-center justify-center text-center">
        <div className="slide-kicker">Rodada {Math.min(i + 1, quiz.length)} de {quiz.length} · acertos da turma: {hits}</div>
        {done ? (
          <>
            <h2 className="slide-serif slide-title mt-8">Turma acertou {hits} de {quiz.length}! 🏆</h2>
            <p className="slide-body-lg mt-8" style={{ color: "var(--slide-muted)" }}>Prática comum não é o mesmo que prática correta.</p>
            <button onClick={() => { setI(0); setPick(null); setHits(0); }} className="mt-12 rounded-full px-10 py-5 slide-body font-semibold" style={{ background: "var(--slide-surface)" }}>Jogar de novo</button>
          </>
        ) : (
          <>
            <h2 className="slide-serif slide-title mt-8 max-w-[1500px]">"{q.t}"</h2>
            <div className="mt-16 flex gap-10">
              {([["etico", "✅ Ético", "var(--slide-b)"], ["jeitinho", "🙈 Jeitinho", "var(--slide-a)"]] as const).map(([k, l, c]) => (
                <button key={k} disabled={pick !== null}
                  onClick={() => { setPick(k); if (k === q.a) { setHits(h => h + 1); addPoints(20); } }}
                  className="rounded-3xl px-16 py-8 slide-subtitle font-semibold transition-opacity"
                  style={{ background: pick === null || q.a === k ? c : "var(--slide-surface)", color: "var(--slide-bg)", opacity: pick !== null && q.a !== k ? 0.3 : 1 }}>
                  {l}
                </button>
              ))}
            </div>
            {pick && (
              <div className="mt-12 flex items-center gap-10">
                <p className="slide-body-lg font-semibold">{pick === q.a ? "Acertou! +20 pontos" : "Hmm… vale discutir com a turma."}</p>
                <button onClick={() => { setI(x => x + 1); setPick(null); }} className="rounded-full px-10 py-4 slide-body font-semibold" style={{ background: "var(--slide-accent)", color: "var(--slide-bg)" }}>Próxima →</button>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}

function Canais() {
  const items = ["[Código de conduta — confirmar]", "[Comissão de ética — confirmar]", "[Canal de denúncia — confirmar]", "[Liderança de referência — confirmar]"];
  return (
    <Layout step="6 · Ética na nossa unidade">
      <div className="flex h-full flex-col justify-center">
        <h2 className="slide-serif slide-title">Ninguém precisa decidir sozinho.</h2>
        <div className="mt-14 grid grid-cols-2 gap-8">
          {items.map(t => <div key={t} className="rounded-3xl px-10 py-10 slide-body-lg" style={{ background: "var(--slide-surface)" }}>{t}</div>)}
        </div>
        <p className="slide-body-lg mt-12" style={{ color: "var(--slide-accent)" }}>Perguntar não é fraqueza, é maturidade profissional.</p>
      </div>
    </Layout>
  );
}

function Fechamento({ points }: { points: number }) {
  return (
    <Layout step="7 · Fechamento e desafio">
      <div className="flex h-full flex-col items-center justify-center text-center">
        <p className="slide-subtitle slide-serif" style={{ color: "var(--slide-muted)" }}>Você já recebeu troco a mais e ficou quieto(a)?</p>
        <h2 className="slide-serif slide-title-lg mt-10 max-w-[1500px]" style={{ color: "var(--slide-accent)" }}>Ética é o que a gente faz quando ninguém está olhando.</h2>
        <div className="mt-14 rounded-3xl px-12 py-8 slide-body-lg" style={{ background: "var(--slide-surface)" }}>
          🎯 Desafio da semana: observe uma decisão pequena em que o caminho mais fácil seria o pior — e escolha com consciência.
        </div>
        <p className="slide-body mt-10 font-semibold">🏆 Pontuação final da turma: {points}</p>
      </div>
    </Layout>
  );
}

function Perguntas() {
  return (
    <Layout step="8 · Perguntas e conversa">
      <div className="flex h-full flex-col justify-center">
        <h2 className="slide-serif slide-title-lg">Agora o espaço é de vocês.</h2>
        <p className="slide-body-lg mt-8" style={{ color: "var(--slide-muted)" }}>Abram o microfone ou escrevam no chat.</p>
        <div className="mt-16 grid grid-cols-2 gap-8">
          <div className="rounded-3xl p-10 slide-body" style={{ background: "var(--slide-surface)" }}>💬 Alguém já viveu uma situação em que foi difícil fazer a coisa certa?</div>
          <div className="rounded-3xl p-10 slide-body" style={{ background: "var(--slide-surface)" }}>🔎 Qual desses casos é mais comum no nosso dia a dia?</div>
        </div>
      </div>
    </Layout>
  );
}

export function getSlides(points: number) {
  return [
    { title: "Abertura", render: (p: SlideProps) => <Abertura {...p} /> },
    { title: "Quem somos", render: () => <QuemSomos /> },
    { title: "Pequenas decisões", render: () => <PequenasDecisoes /> },
    { title: "Caso 1: o crédito", render: (p: SlideProps) => <CaseSlide {...p} n={1} title="O crédito" text="Um colega apresenta uma ideia sua na reunião e recebe os elogios. O que você faz?" options={["Deixa passar para evitar conflito", "Conversa com o colega depois, em particular", "Corrige na hora, diante de todos"]} /> },
    { title: "Caso 2: o número ajustado", render: (p: SlideProps) => <CaseSlide {...p} n={2} title='O número "ajustado"' text="O prazo estourou. Um dado está ligeiramente fora do esperado, e arredondar resolveria. O que você faz?" options={["Arredonda, a diferença é pequena", "Entrega com o dado real e explica", "Pede mais prazo"]} /> },
    { title: "Caso 3: o erro que ninguém viu", render: (p: SlideProps) => <CaseSlide {...p} n={3} title="O erro que ninguém viu" text="Sua equipe cometeu um erro, mas ninguém mais notou. O que você faz?" options={["Corrige em silêncio", "Avisa a liderança", "Espera para ver se alguém percebe"]} /> },
    { title: "3 perguntas", render: (p: SlideProps) => <TresPerguntas {...p} /> },
    { title: "Jogo: ético ou jeitinho?", render: (p: SlideProps) => <JogoJeitinho {...p} /> },
    { title: "Canais", render: () => <Canais /> },
    { title: "Fechamento", render: () => <Fechamento points={points} /> },
    { title: "Perguntas", render: () => <Perguntas /> },
  ];
}
