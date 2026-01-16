// ============================================================
// components/send-summary-button.tsx
// 뉴스 요약 메일 발송 버튼 (모달 팝업 버전)
// - 입체감 + hover 확대
// - 발송 완료 시 중앙 모달 알림 (자동 사라짐 3초)
// - 버튼 최소 크기 확보, 줄바꿈 방지
// ============================================================

"use client";

import { useState } from "react";
import { sendSummary } from "@/lib/api";
import { Loader2, Check, X } from "lucide-react";

export function SendSummaryButton() {
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState<{ message: string; success: boolean } | null>(null);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await sendSummary();
      setPopup({ message: res.status || "메일 발송 완료", success: true });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "메일 발송 실패";
      setPopup({ message: msg, success: false });
    } finally {
      setLoading(false);
      // 3초 후 자동 사라짐
      setTimeout(() => setPopup(null), 3000);
    }
  };

  return (
    <>
      <button
        onClick={handleClick}
        disabled={loading}
        className={`
          min-w-[160px] min-h-[44px] px-5 py-2.5 rounded-md text-white font-medium text-base
          bg-gradient-to-r from-emerald-400 to-emerald-500
          shadow-md transition-all duration-200
          hover:shadow-lg hover:scale-102
          disabled:opacity-50 disabled:cursor-not-allowed
          flex items-center justify-center gap-2 whitespace-nowrap
        `}
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>발송 중...</span>
          </div>
        ) : (
          "일간 요약 발송"
        )}
      </button>

      {/* 중앙 모달 팝업 */}
      {popup && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div
            className={`
              flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg pointer-events-auto
              ${popup.success ? "bg-emerald-50 border border-emerald-300 text-emerald-800" : "bg-red-50 border border-red-300 text-red-800"}
              animate-fade-in
            `}
          >
            {popup.success ? <Check className="w-5 h-5" /> : <X className="w-5 h-5" />}
            <span className="font-medium">{popup.message}</span>
          </div>
        </div>
      )}
    </>
  );
}
