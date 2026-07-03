"use client";

interface Props {
  mbti: string;
  title: string;
}

export default function ShareButton({ mbti, title }: Props) {
  function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `나의 IT 부캐는 ${mbti} "${title}"! 너도 해봐 👇`;

    if (navigator.share) {
      navigator.share({ title: "IT 부캐 찾기 테스트", text, url }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${text}\n${url}`).then(() => {
        alert("링크가 클립보드에 복사되었습니다! 🎉");
      });
    }
  }

  return (
    <button
      onClick={handleShare}
      className="w-full py-4 px-6 rounded-2xl font-bold text-base text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl"
      style={{ background: "linear-gradient(135deg, #4f46e5, #0891b2)" }}
    >
      🔗 결과 링크 복사하기
    </button>
  );
}
