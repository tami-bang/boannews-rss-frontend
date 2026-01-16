// ============================================================
// components/news-card.tsx
// 뉴스 카드 컴포넌트
// - isLatest가 true이면 "최신뉴스" 라벨 표시
// - 카드 배경은 일반 카드와 동일, 라벨만 강조
// ============================================================

"use client"

import React from "react"
import { Card } from "@/components/ui/card"

interface NewsCardProps {
  title: string
  link: string
  category: string
  pubDate: string
  isLatest?: boolean
}

export function NewsCard({ title, link, category, pubDate, isLatest = false }: NewsCardProps) {
  return (
    <Card
      className={`p-4 border transition hover:shadow-lg border-gray-200 relative bg-white`}
    >
      <a href={link} target="_blank" rel="noopener noreferrer" className="no-underline block">
        {/* 카테고리 */}
        <div className="text-sm font-medium text-emerald-700 mb-1">{category}</div>

        {/* 제목 */}
        <h3 className="font-semibold text-lg hover:text-emerald-800">{title}</h3>

        {/* 발행 날짜 */}
        <div className="text-xs text-gray-500 mt-2">
          {new Date(pubDate).toLocaleString("ko-KR")}
        </div>

        {/* 최신뉴스 라벨 */}
        {isLatest && (
          <div className="absolute bottom-2 right-2 text-xs font-medium text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shadow-sm">
            최신뉴스
          </div>
        )}
      </a>
    </Card>    
  )
}
