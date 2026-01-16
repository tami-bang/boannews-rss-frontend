// ============================================================
// lib/category.ts
// BoanNews RSS 카테고리 매핑: URL → 화면 표시명
// - 전체보기, 메인/뉴스/세부 카테고리 구분
// ============================================================

// 버튼용 전체보기(DB 키 기준)
export const BUTTON_CATEGORIES = [
  "all", // 버튼용 전체보기
  "security",
  "it",
  "safety",
  "securityworld",
  "incidents",
  "public-policy"
]

// RSS URL → DB 키 매핑
export const CATEGORY_MAPPING: Record<string, string> = {
  // 전체기사
  "http://www.boannews.com/media/news_rss.xml": "all", // RSS 전체기사

  // 메인 카테고리
  "http://www.boannews.com/media/news_rss.xml?mkind=1": "security",
  "http://www.boannews.com/media/news_rss.xml?mkind=2": "it",
  "http://www.boannews.com/media/news_rss.xml?mkind=4": "safety",
  "http://www.boannews.com/media/news_rss.xml?mkind=5": "securityworld",

  // 뉴스 카테고리
  "http://www.boannews.com/media/news_rss.xml?kind=1": "incidents",
  "http://www.boannews.com/media/news_rss.xml?kind=2": "public-policy",
  "http://www.boannews.com/media/news_rss.xml?kind=3": "business",
  "http://www.boannews.com/media/news_rss.xml?kind=4": "international",
  "http://www.boannews.com/media/news_rss.xml?kind=5": "tech",
  "http://www.boannews.com/media/news_rss.xml?kind=6": "opinion",

  // 세부 카테고리
  "http://www.boannews.com/media/news_rss.xml?skind=5": "alert",
  "http://www.boannews.com/media/news_rss.xml?skind=7": "feature",
  "http://www.boannews.com/media/news_rss.xml?skind=3": "interview",
  "http://www.boannews.com/media/news_rss.xml?skind=2": "column",
  "http://www.boannews.com/media/news_rss.xml?skind=6": "policy",
}

// DB 키 → 화면 표시명
export const CATEGORY_LABELS: Record<string, string> = {
  all: "전체기사",                // 버튼용 전체보기
  security: "SECURITY",
  it: "IT",
  safety: "SAFETY",
  securityworld: "SecurityWorld",
  incidents: "사건·사고",
  "public-policy": "공공·정책",
  business: "비즈니스",
  international: "국제",
  tech: "테크",
  opinion: "오피니언",
  alert: "긴급경보",
  feature: "기획특집",
  interview: "인터뷰",
  column: "보안컬럼",
  policy: "보안정책",

  // URL 그대로 나오는 경우 대비
  "http://www.boannews.com/media/news_rss.xml": "전체기사(RSS)"
}

/**
 * URL 또는 DB 키 → 화면 표시명
 */
export function getCategoryLabel(key: string): string {
  // 먼저 URL → DB 키 매핑 적용
  const mappedKey = CATEGORY_MAPPING[key] || key
  return CATEGORY_LABELS[mappedKey] || `[${mappedKey}]`
}

