import Link from "next/link";
import { notFound } from "next/navigation";
import { mbtiResults } from "@/lib/mbti-results";
import ShareButton from "./ShareButton";

interface Props {
  params: Promise<{ mbti: string }>;
}

export function generateStaticParams() {
  return Object.keys(mbtiResults).map((mbti) => ({ mbti }));
}

export default async function ResultPage({ params }: Props) {
  const { mbti } = await params;
  const result = mbtiResults[mbti.toUpperCase()];
  if (!result) notFound();

  const letters = result.mbti.split("");

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md animate-fade-slide-up">

        {/* 상단 배지 */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass-card text-cyan-300 border-cyan-500/30">
            ✨ 나의 IT 부캐 유형
          </span>
        </div>

        {/* 결과 메인 카드 */}
        <div
          className="rounded-3xl p-6 mb-5 text-center relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${getGradientColors(result.color)})`,
            boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
          }}
        >
          {/* 배경 장식 */}
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-black/10 translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            {/* 이모지 */}
            <div className="text-6xl mb-4">{result.emoji}</div>

            {/* MBTI 알파벳 */}
            <div className="flex justify-center gap-1 mb-3">
              {letters.map((letter, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-black text-white"
                  style={{ background: "rgba(0,0,0,0.25)" }}
                >
                  {letter}
                </div>
              ))}
            </div>

            {/* 타이틀 */}
            <h1 className="text-2xl font-extrabold text-white mb-2 leading-tight">
              {result.title}
            </h1>
            <p className="text-sm text-white/80 leading-relaxed px-4">
              {result.subtitle}
            </p>
          </div>
        </div>

        {/* 특징 카드 */}
        <div className="glass-card rounded-2xl p-5 mb-4">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <span>📋</span> 나의 업무 특징
          </h2>
          <ul className="space-y-3">
            {result.traits.map((trait, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #4f46e5, #22d3ee)" }}
                >
                  {i + 1}
                </span>
                <p className="text-sm text-slate-300 leading-relaxed">{trait}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* 궁합 카드 */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-base">💚</span>
              <span className="text-xs font-bold text-green-400">찰떡궁합</span>
            </div>
            <p className="text-xl font-black text-white mb-1">{result.bestPartner}</p>
            <p className="text-xs text-slate-400 leading-relaxed">{result.bestPartnerReason}</p>
          </div>
          <div className="glass-card rounded-2xl p-4">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-base">🔥</span>
              <span className="text-xs font-bold text-red-400">환장의 케미</span>
            </div>
            <p className="text-xl font-black text-white mb-1">{result.worstPartner}</p>
            <p className="text-xs text-slate-400 leading-relaxed">{result.worstPartnerReason}</p>
          </div>
        </div>

        {/* 액션 버튼 */}
        <div className="space-y-3">
          <ShareButton mbti={result.mbti} title={result.title} />
          <Link
            href="/quiz"
            className="block w-full text-center py-3.5 px-6 rounded-2xl font-semibold text-sm text-slate-300 glass-card hover:text-white transition-all duration-200 hover:scale-[1.02]"
          >
            🔄 테스트 다시 하기
          </Link>
          <Link
            href="/"
            className="block w-full text-center py-3 px-6 rounded-xl font-medium text-xs text-slate-500 hover:text-slate-400 transition-colors"
          >
            홈으로 돌아가기
          </Link>
        </div>

        {/* 16가지 유형 힌트 */}
        <p className="text-center text-slate-600 text-xs mt-8">
          친구에게 공유하고 나의 찰떡 파트너를 찾아보세요 🤝
        </p>
      </div>
    </main>
  );
}

function getGradientColors(colorClass: string): string {
  const map: Record<string, string> = {
    "from-violet-600 to-indigo-700": "rgba(124,58,237,0.9), rgba(67,56,202,0.9)",
    "from-cyan-600 to-blue-700": "rgba(8,145,178,0.9), rgba(29,78,216,0.9)",
    "from-orange-500 to-red-600": "rgba(249,115,22,0.9), rgba(220,38,38,0.9)",
    "from-yellow-500 to-orange-500": "rgba(234,179,8,0.9), rgba(249,115,22,0.9)",
    "from-purple-600 to-violet-700": "rgba(147,51,234,0.9), rgba(109,40,217,0.9)",
    "from-pink-500 to-rose-600": "rgba(236,72,153,0.9), rgba(225,29,72,0.9)",
    "from-teal-500 to-cyan-600": "rgba(20,184,166,0.9), rgba(8,145,178,0.9)",
    "from-amber-400 to-yellow-500": "rgba(251,191,36,0.9), rgba(234,179,8,0.9)",
    "from-slate-500 to-gray-700": "rgba(100,116,139,0.9), rgba(55,65,81,0.9)",
    "from-green-500 to-teal-600": "rgba(34,197,94,0.9), rgba(13,148,136,0.9)",
    "from-blue-600 to-indigo-700": "rgba(37,99,235,0.9), rgba(67,56,202,0.9)",
    "from-rose-400 to-pink-600": "rgba(251,113,133,0.9), rgba(219,39,119,0.9)",
    "from-indigo-500 to-blue-600": "rgba(99,102,241,0.9), rgba(37,99,235,0.9)",
    "from-fuchsia-500 to-purple-600": "rgba(217,70,239,0.9), rgba(147,51,234,0.9)",
    "from-red-500 to-orange-600": "rgba(239,68,68,0.9), rgba(234,88,12,0.9)",
    "from-lime-400 to-green-500": "rgba(163,230,53,0.9), rgba(34,197,94,0.9)",
  };
  return map[colorClass] ?? "rgba(99,102,241,0.9), rgba(34,211,238,0.8)";
}
