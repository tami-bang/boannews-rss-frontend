"use client"

import { useState, useEffect } from "react"
import { NewsCard } from "@/components/news-card"
import { CategoryFilter } from "@/components/category-filter"
import { SendSummaryButton } from "@/components/send-summary-button"
import { Loader2 } from "lucide-react"

interface Article {
  id: string | number
  title: string
  link: string
  category: string
  pub_date: string
}

const CATEGORIES = ["전체", "SECURITY", "IT", "SAFETY", "SecurityWorld", "사건·사고", "공공·정책"]

// API 서버 주소 - 환경변수 또는 기본값 사용
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

export function NewsList() {
  const [articles, setArticles] = useState<Article[]>([])
  const [selectedCategory, setSelectedCategory] = useState("전체")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchArticles() {
      setIsLoading(true)
      setError(null)
      try {
        const response = await fetch(`${API_BASE_URL}/articles`)
        if (!response.ok) {
          throw new Error("뉴스를 불러오는데 실패했습니다.")
        }
        const data = await response.json()
        setArticles(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "오류가 발생했습니다.")
        // 데모 데이터 표시
        setArticles([
          {
            id: 1,
            title: "[보안뉴스] 2024년 상반기 주요 사이버 보안 위협 동향 분석",
            link: "https://example.com/news/1",
            category: "SECURITY",
            pub_date: "2024-01-15T09:00:00Z",
          },
          {
            id: 2,
            title: "클라우드 보안 강화를 위한 제로트러스트 아키텍처 도입 가이드",
            link: "https://example.com/news/2",
            category: "IT",
            pub_date: "2024-01-14T14:30:00Z",
          },
          {
            id: 3,
            title: "정부, 사이버보안 관련 신규 정책 발표 예정",
            link: "https://example.com/news/3",
            category: "공공·정책",
            pub_date: "2024-01-14T10:00:00Z",
          },
          {
            id: 4,
            title: "랜섬웨어 공격 증가에 따른 기업 대응 방안",
            link: "https://example.com/news/4",
            category: "SecurityWorld",
            pub_date: "2024-01-13T16:45:00Z",
          },
          {
            id: 5,
            title: "IoT 기기 보안 취약점 발견, 긴급 패치 권고",
            link: "https://example.com/news/5",
            category: "SAFETY",
            pub_date: "2024-01-13T11:20:00Z",
          },
          {
            id: 6,
            title: "대규모 개인정보 유출 사건 발생, 수사 착수",
            link: "https://example.com/news/6",
            category: "사건·사고",
            pub_date: "2024-01-12T08:15:00Z",
          },
        ])
      } finally {
        setIsLoading(false)
      }
    }

    fetchArticles()
  }, [])

  const filteredArticles =
    selectedCategory === "전체" ? articles : articles.filter((article) => article.category === selectedCategory)

  // 최신 3건 ID 추출
  const latestIds = new Set(
    [...articles]
      .sort((a, b) => new Date(b.pub_date).getTime() - new Date(a.pub_date).getTime())
      .slice(0, 3)
      .map((a) => a.id),
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <CategoryFilter categories={CATEGORIES} selected={selectedCategory} onSelect={setSelectedCategory} />
        <SendSummaryButton apiBaseUrl={API_BASE_URL} />
      </div>

      {error && (
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-amber-800 text-sm">
          <p>⚠️ {error}</p>
          <p className="text-xs mt-1 text-amber-600">데모 데이터를 표시합니다.</p>
        </div>
      )}

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-emerald-500" />
          <span className="ml-3 text-muted-foreground">뉴스를 불러오는 중...</span>
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="text-center py-20 text-muted-foreground">
          <p>표시할 뉴스가 없습니다.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredArticles.map((article) => (
            <NewsCard
              key={article.id}
              title={article.title}
              link={article.link}
              category={article.category}
              pubDate={article.pub_date}
              isLatest={latestIds.has(article.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
