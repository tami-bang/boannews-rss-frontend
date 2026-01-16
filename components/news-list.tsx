// ============================================================
// components/news-list.tsx
// 뉴스 리스트 컴포넌트 (Next.js)
// - 전체 뉴스 표시
// - 카테고리 필터링
// - 최신 3건 하이라이트
// - 페이지네이션: 한 페이지 15개
// - 우측 하단 스크롤 이동 버튼 추가
// ============================================================

"use client"

import { useState, useEffect } from "react"
import { NewsCard } from "@/components/news-card"
import { CategoryFilter } from "@/components/category-filter"
import { SendSummaryButton } from "@/components/send-summary-button"
import { Loader2 } from "lucide-react"
import { fetchArticles, Article } from "@/lib/api"
import { getCategoryLabel, BUTTON_CATEGORIES } from "@/lib/category"

export function NewsList() {
  // ============================
  // 상태 정의
  // ============================
  const [articles, setArticles] = useState<Article[]>([])
  const [categories, setCategories] = useState<string[]>(BUTTON_CATEGORIES)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentPage, setCurrentPage] = useState(1) // 현재 페이지
  const ARTICLES_PER_PAGE = 15                       // 한 페이지 뉴스 수

  // ============================
  // 뉴스 API 호출
  // ============================
  useEffect(() => {
    async function getArticles() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await fetchArticles()
        console.log("Fetched articles:", data.articles)
        setArticles(data.articles)

        // 기사에서 실제 사용되는 카테고리 URL/키를 버튼 목록에 추가
        const uniqueCats = Array.from(new Set(data.articles.map(a => a.category)))
        setCategories([...BUTTON_CATEGORIES, ...uniqueCats.filter(c => !BUTTON_CATEGORIES.includes(c))])
      } catch (err) {
        setError(err instanceof Error ? err.message : "뉴스 불러오기 오류")
      } finally {
        setIsLoading(false)
      }
    }
    getArticles()
  }, [])

  // ============================
  // 선택된 카테고리 필터링
  // ============================
  const filteredArticles =
    selectedCategory === "all"
      ? articles
      : articles.filter(a => a.category === selectedCategory)

  // ============================
  // 페이지네이션
  // ============================
  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE)
  const startIdx = (currentPage - 1) * ARTICLES_PER_PAGE
  const endIdx = startIdx + ARTICLES_PER_PAGE
  const paginatedArticles = filteredArticles.slice(startIdx, endIdx)

  // ============================
  // 최신 3건 ID 추출 (하이라이트)
  // ============================
  const latestIds = new Set(
    [...articles]
      .sort((a, b) => new Date(b.pub_date).getTime() - new Date(a.pub_date).getTime())
      .slice(0, 3)
      .map(a => a.id)
  )

  // ============================
  // JSX 렌더링
  // ============================
  return (
    <div className="space-y-6 relative">
      {/* 필터 + 메일 버튼 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onSelect={(cat) => { setSelectedCategory(cat); setCurrentPage(1) }}
          getLabel={getCategoryLabel}
        />
        <SendSummaryButton />
      </div>

      {/* 에러 메시지 */}
      {error && (
        <div className="rounded-lg bg-amber-50 border border-amber-200 p-4 text-amber-800 text-sm">
          <p>{error}</p>
        </div>
      )}

      {/* 로딩 상태 */}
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
        <>
          {/* 뉴스 카드 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {paginatedArticles.map(article => (
              <NewsCard
                key={article.id}
                title={article.title}
                link={article.link}
                category={getCategoryLabel(article.category)}
                pubDate={article.pub_date}
                isLatest={latestIds.has(article.id)}
              />
            ))}
          </div>

          {/* 페이지네이션 버튼 */}
          <div className="flex justify-center mt-6 gap-2">
            <button
              className="px-2 py-0.5 text-sm border rounded-md hover:bg-gray-100 disabled:opacity-40 transition"
              onClick={() => setCurrentPage(prev => prev - 1)}
              disabled={currentPage === 1}
            >
              이전
            </button>

            <span className="px-2 py-0.5 text-sm">{currentPage} / {totalPages}</span>

            <button
              className="px-2 py-0.5 text-sm border rounded-md hover:bg-gray-100 disabled:opacity-40 transition"
              onClick={() => setCurrentPage(prev => prev + 1)}
              disabled={currentPage === totalPages}
            >
              다음
            </button>
          </div>
        </>
      )}

      {/* ============================
          우측 하단 스크롤 이동 버튼
      ============================ */}
      <div className="fixed right-4 bottom-4 flex flex-col gap-2 z-50">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-8 h-8 bg-emerald-500 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
          title="맨 위로"
        >
          ↑
        </button>
        <button
          onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}
          className="w-8 h-8 bg-emerald-500 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform"
          title="맨 아래로"
        >
          ↓
        </button>
      </div>
    </div>
  )
}
