"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { questions, calculateMBTI, type Dimension } from "@/lib/quiz-data";
import { saveResult } from "@/lib/supabase";

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Dimension[]>([]);
  const [fading, setFading] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const question = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  async function handleChoice(score: Dimension, idx: number) {
    if (fading) return;
    setSelected(idx);
    setFading(true);

    await new Promise((r) => setTimeout(r, 500));

    const newAnswers = [...answers, score];

    if (currentIndex < questions.length - 1) {
      setAnswers(newAnswers);
      setCurrentIndex((i) => i + 1);
      setFading(false);
      setSelected(null);
    } else {
      const mbti = calculateMBTI(newAnswers);
      try {
        await saveResult(mbti, newAnswers.map((_, i) => i));
      } catch {
        // 저장 실패 무시, 결과는 계속 보여줌
      }
      router.push(`/result/${mbti}`);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">

        {/* 진행 상황 */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-xs font-semibold text-indigo-400 tracking-widest uppercase">
              Question
            </span>
            <span className="text-sm font-bold text-slate-300">
              <span className="text-indigo-400 text-lg">{currentIndex + 1}</span>
              <span className="text-slate-500"> / {questions.length}</span>
            </span>
          </div>
          {/* 프로그레스 바 */}
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #4f46e5, #22d3ee)",
              }}
            />
          </div>
        </div>

        {/* 질문 카드 */}
        <div
          className={`glass-card rounded-2xl p-6 mb-6 transition-all duration-300 ${
            fading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"
          }`}
          style={{ transitionTimingFunction: "ease-out" }}
        >
          {/* 차원 레이블 */}
          <div className="mb-4">
            <span className="text-xs px-2 py-1 rounded-md font-mono font-bold"
              style={{ background: "rgba(99,102,241,0.2)", color: "#a5b4fc" }}>
              {getDimensionLabel(currentIndex)}
            </span>
          </div>
          <p className="text-lg font-semibold text-slate-100 leading-relaxed">
            {question.text}
          </p>
        </div>

        {/* 선택지 버튼 */}
        <div className={`space-y-3 transition-all duration-300 ${fading ? "opacity-0" : "opacity-100"}`}>
          {question.choices.map((choice, idx) => (
            <button
              key={idx}
              onClick={() => handleChoice(choice.score, idx)}
              disabled={fading}
              className={`w-full text-left p-4 rounded-2xl font-medium text-sm leading-relaxed transition-all duration-200
                ${selected === idx
                  ? "scale-98 border-indigo-400 text-white"
                  : "hover:scale-[1.02] hover:border-indigo-500/60 text-slate-300 hover:text-white"
                }
              `}
              style={{
                background: selected === idx
                  ? "linear-gradient(135deg, rgba(79,70,229,0.4), rgba(34,211,238,0.2))"
                  : "rgba(255,255,255,0.04)",
                border: `1px solid ${selected === idx ? "rgba(99,102,241,0.6)" : "rgba(255,255,255,0.08)"}`,
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                  style={{
                    background: selected === idx
                      ? "linear-gradient(135deg, #4f46e5, #22d3ee)"
                      : "rgba(99,102,241,0.2)",
                    color: selected === idx ? "white" : "#818cf8",
                  }}
                >
                  {idx === 0 ? "A" : "B"}
                </span>
                <span>{choice.text}</span>
              </div>
            </button>
          ))}
        </div>

        {/* 점 인디케이터 */}
        <div className="flex justify-center gap-2 mt-8">
          {questions.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === currentIndex ? "20px" : "6px",
                height: "6px",
                background: i < currentIndex
                  ? "linear-gradient(90deg, #4f46e5, #22d3ee)"
                  : i === currentIndex
                  ? "linear-gradient(90deg, #4f46e5, #22d3ee)"
                  : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

function getDimensionLabel(index: number): string {
  const labels = ["E vs I", "E vs I", "S vs N", "S vs N", "T vs F", "T vs F", "J vs P", "J vs P"];
  return labels[index] ?? "";
}
