import Link from "next/link";
import { getTotalCount } from "@/lib/supabase";

export const revalidate = 60;

export default async function HomePage() {
  let count = 0;
  try {
    count = await getTotalCount();
  } catch {
    count = 0;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      <div className="w-full max-w-md animate-fade-slide-up">

        {/* 상단 배지 */}
        <div className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase glass-card text-indigo-300 border-indigo-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 dot-pulse" />
            MBTI · IT 직무 테스트
          </span>
        </div>

        {/* 타이틀 */}
        <h1 className="text-center text-3xl font-extrabold leading-tight mb-4 tracking-tight">
          출근길 내 모습으로 알아보는{" "}
          <span className="gradient-text block mt-1">'IT 부캐' 테스트</span>
        </h1>

        {/* 서브 타이틀 */}
        <p className="text-center text-slate-400 text-sm leading-relaxed mb-8 px-2">
          협업 스타일부터 위기 대처법까지,<br />
          내 MBTI 유형에 맞는 IT 직무 페르소나는?
        </p>

        {/* 실시간 카운팅 배너 */}
        <div className="mb-8 rounded-2xl p-4 text-center"
          style={{ background: "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(34,211,238,0.15))", border: "1px solid rgba(99,102,241,0.3)" }}>
          <p className="text-sm font-medium text-indigo-200">
            👥 이미{" "}
            <span className="text-2xl font-black text-white mx-1">
              {count.toLocaleString()}
            </span>
            명의 동료들이 자신의 부캐를 확인했어요!
          </p>
        </div>

        {/* CTA 버튼 */}
        <Link
          href="/quiz"
          className="block w-full text-center py-4 px-8 rounded-2xl font-bold text-lg text-white transition-all duration-300 hover:scale-105 hover:shadow-2xl glow-indigo"
          style={{ background: "linear-gradient(135deg, #4f46e5, #0891b2)" }}
        >
          내 IT 부캐 확인하러 가기 →
        </Link>

        {/* 하단 힌트 */}
        <p className="text-center text-slate-600 text-xs mt-6">
          ⏱️ 약 2분 · 8개의 질문 · 16가지 유형 결과
        </p>

        {/* 유형 미리보기 카드들 */}
        <div className="mt-12 grid grid-cols-2 gap-3">
          {[
            { emoji: "🏗️", label: "아키텍트 마스터", mbti: "INTJ" },
            { emoji: "🚀", label: "빌드업 CPO", mbti: "ENTJ" },
            { emoji: "🎨", label: "감성 디자이너", mbti: "INFP" },
            { emoji: "🔧", label: "버그 킬러", mbti: "ISTP" },
          ].map((item) => (
            <div key={item.mbti} className="glass-card rounded-xl p-3 flex items-center gap-3">
              <span className="text-2xl">{item.emoji}</span>
              <div>
                <p className="text-xs text-slate-400">{item.mbti}</p>
                <p className="text-xs font-semibold text-slate-200">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-slate-600 text-xs mt-3">+12가지 유형 더 있어요</p>
      </div>
    </main>
  );
}
