import { useState } from "react";

export type EthicsQuestion = {
  question: string;
  options: string[];
  correct: number;
};

const defaultQuestions: EthicsQuestion[] = [
  {
    question: "Você identifica um erro em um relatório antes do envio. O que faz?",
    options: ["Ignora para evitar problema", "Comunica e corrige", "Culpa outra pessoa"],
    correct: 1,
  },
  {
    question: "Uma informação do trabalho é sigilosa. Como agir?",
    options: ["Compartilhar com qualquer pessoa", "Manter responsabilidade e sigilo", "Publicar nas redes sociais"],
    correct: 1,
  },
];

export function EthicsGame({ questions = defaultQuestions }: { questions?: EthicsQuestion[] }) {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");

  if (!started) {
    return (
      <section className="rounded-3xl p-10 text-center shadow-2xl" style={{ background: "var(--slide-surface)" }}>
        <h2 className="slide-title">Ética em Jogo</h2>
        <p className="slide-body mt-4">Digite seu nome e participe do desafio.</p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Digite seu nome"
          className="mt-8 rounded-2xl px-6 py-4 text-black"
        />
        <button
          disabled={!name}
          onClick={() => setStarted(true)}
          className="ml-4 rounded-2xl px-8 py-4 font-bold"
          style={{ background: "var(--slide-accent)", color: "var(--slide-bg)" }}
        >
          Começar jogo
        </button>
      </section>
    );
  }

  const q = questions[current];

  if (!q) {
    return (
      <section className="rounded-3xl p-10 text-center" style={{ background: "var(--slide-surface)" }}>
        <h2 className="slide-title">Parabéns, {name}! 🏆</h2>
        <p className="slide-body mt-6">Pontuação final: {score} pontos</p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl p-10" style={{ background: "var(--slide-surface)" }}>
      <h2 className="slide-subtitle">{q.question}</h2>
      <div className="mt-8 grid gap-4">
        {q.options.map((option, index) => (
          <button
            key={option}
            onClick={() => {
              if (index === q.correct) {
                setScore((s) => s + 10);
                setFeedback("Resposta correta! +10 pontos");
              } else {
                setFeedback("Vamos refletir sobre essa escolha.");
              }
              setTimeout(() => {
                setFeedback("");
                setCurrent((c) => c + 1);
              }, 900);
            }}
            className="rounded-2xl p-5 text-left transition hover:scale-105"
            style={{ background: "var(--slide-bg)" }}
          >
            {option}
          </button>
        ))}
      </div>
      {feedback && <p className="mt-6 slide-body">{feedback}</p>}
    </section>
  );
}
