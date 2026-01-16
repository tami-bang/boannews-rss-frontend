// ============================================================
// lib/api.ts
// FastAPI ↔ Next.js 프론트용 API 헬퍼
// - 뉴스 조회: /articles
// - 일간 요약 메일 발송: /send-summary
// ============================================================

export interface Article {
  id: number | string
  title: string
  link: string
  category: string // DB 키 또는 URL
  pub_date: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"

/**
 * 뉴스 기사 가져오기
 */
export async function fetchArticles(): Promise<{ articles: Article[] }> {
  try {
    const res = await fetch(`${API_BASE_URL}/articles`)
    if (!res.ok) throw new Error("뉴스를 불러오는데 실패했습니다.")
    const data = await res.json()
    if (!data || !Array.isArray(data.articles)) throw new Error("API 응답 형식 오류")
    return data
  } catch (err) {
    console.error("fetchArticles 에러:", err)
    throw err
  }
}

/**
 * 일간 뉴스 요약 메일 발송
 */
export async function sendSummary(): Promise<{ status: string }> {
  try {
    const res = await fetch(`${API_BASE_URL}/send-summary`)
    if (!res.ok) throw new Error("메일 발송 실패")
    return res.json()
  } catch (err) {
    console.error("sendSummary 에러:", err)
    throw err
  }
}
