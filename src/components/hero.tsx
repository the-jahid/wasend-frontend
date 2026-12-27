import { CheckCheck } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";

type Thread = { lang?: string; time: string; question: string; answer: string };

const spanish = { lang: "es", question: "¿Tienen pastel sin huevo?", answer: "¡Sí! En 500 g y 1 kg 🎂" };
const hindi = { lang: "hi", question: "क्या रविवार को डिलीवरी होती है?", answer: "जी हाँ! रोज़ सुबह 9 से रात 9 बजे तक।" };
const english = { lang: "en", question: "Can I order for tomorrow?", answer: "Of course! What time works for you?" };

const samples: Record<"en" | "it-IT" | "pt-BR", { label: string; read: string; threads: Thread[] }> = {
  en: {
    label: "Examples of customers asking Wasend questions, and its replies",
    read: "Read",
    threads: [
      { time: "9:41 AM", question: "Hi! Are you open today? 👋", answer: "Yes! We’re open until 8 PM 😊" },
      { time: "11:52 PM", ...spanish },
      { time: "2:17 AM", ...hindi },
    ],
  },
  "it-IT": {
    label: "Esempi di domande dei clienti e risposte di Wasend",
    read: "Letto",
    threads: [
      { time: "09:41", question: "Ciao! Oggi siete aperti? 👋", answer: "Sì, fino alle 20 😊" },
      { time: "23:52", ...spanish },
      { time: "02:17", ...english },
    ],
  },
  "pt-BR": {
    label: "Exemplos de perguntas de clientes e respostas da Wasend",
    read: "Lida",
    threads: [
      { time: "09:41", question: "Oi! Vocês abrem hoje? 👋", answer: "Sim, até as 20h 😊" },
      { time: "23:52", ...spanish },
      { time: "02:17", ...english },
    ],
  },
};

/** Where a message sits on the ring, counted clockwise. Each answer follows its question. */
const place = (index: number) => ({ "--i": index }) as CSSProperties;

/** Questions and answers circle the assistant. The movement is in landing.css. */
export function AssistantArt({ locale = "en" }: { locale?: keyof typeof samples }) {
  const { label, read, threads } = samples[locale];
  return (
    <figure className="scene" aria-label={label}>
      <div className="scene-ring" />
      <Image
        className="scene-robot"
        src="/wasend-courier.webp"
        alt=""
        width={1000}
        height={1000}
        unoptimized
        loading="eager"
        fetchPriority="high"
      />
      <ul className="scene-threads">
        {threads.map(({ lang, time, question, answer }, i) => (
          <li key={time}>
            <p className="scene-ask" style={place(i * 2)}><span lang={lang}>{question}</span><small>{time}</small></p>
            <p className="scene-reply" style={place(i * 2 + 1)}>
              <span lang={lang}>{answer}</span>
              <small>{time} <CheckCheck size={17} aria-label={read} /></small>
            </p>
          </li>
        ))}
      </ul>
    </figure>
  );
}
