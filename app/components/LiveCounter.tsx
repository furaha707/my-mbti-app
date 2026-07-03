"use client";

import { useEffect, useState } from "react";

interface Props {
  initialCount: number;
}

export default function LiveCounter({ initialCount }: Props) {
  const [count, setCount] = useState(initialCount);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    async function fetchCount() {
      try {
        const res = await fetch("/api/count", { cache: "no-store" });
        const data = await res.json();
        if (data.count !== count) {
          setIsUpdating(true);
          setTimeout(() => {
            setCount(data.count);
            setIsUpdating(false);
          }, 200);
        }
      } catch {
        // 네트워크 오류 시 현재 값 유지
      }
      timer = setTimeout(fetchCount, 10000); // 10초마다 폴링
    }

    timer = setTimeout(fetchCount, 10000);
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <div
      className="mb-8 rounded-2xl p-4 text-center"
      style={{
        background:
          "linear-gradient(135deg, rgba(99,102,241,0.2), rgba(34,211,238,0.15))",
        border: "1px solid rgba(99,102,241,0.3)",
      }}
    >
      <p className="text-sm font-medium text-indigo-200">
        👥 이미{" "}
        <span
          className={`text-2xl font-black mx-1 transition-all duration-300 ${
            isUpdating ? "opacity-0 scale-90" : "opacity-100 scale-100"
          }`}
          style={{ display: "inline-block", color: "#fff" }}
        >
          {count.toLocaleString()}
        </span>
        명의 동료들이 자신의 부캐를 확인했어요!
      </p>
    </div>
  );
}
