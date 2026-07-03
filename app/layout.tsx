import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "IT 부캐 찾기 테스트 | 내 성격에 딱 맞는 IT 직무 페르소나",
  description: "협업 스타일부터 위기 대처법까지, 내 MBTI 유형에 맞는 IT 직무 페르소나를 8개의 질문으로 찾아보세요!",
  openGraph: {
    title: "IT 부캐 찾기 테스트",
    description: "나의 IT 직장인 부캐는 무엇일까? 8문항으로 알아보세요!",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-20%] left-[10%] w-96 h-96 rounded-full bg-indigo-600/20 blur-3xl" />
          <div className="absolute bottom-[-10%] right-[5%] w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="absolute top-[40%] left-[50%] w-64 h-64 rounded-full bg-violet-600/10 blur-3xl" />
        </div>
        {children}
      </body>
    </html>
  );
}
