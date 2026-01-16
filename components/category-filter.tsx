// ============================================================
// category-filter.tsx
// 카테고리 필터 버튼 컴포넌트
// - DB 키 기준 내부 로직 유지
// - 화면 표시명(label) 매핑 가능
// - 선택된 버튼은 파스텔 초록 계열
// - 선택되지 않은 버튼은 흰색 배경, 입체적 네임카드 느낌
// ============================================================

interface CategoryFilterProps {
  categories: string[]               // DB 키 기준
  selected: string
  onSelect: (cat: string) => void
  getLabel?: (cat: string) => string // 선택적 표시명 매핑 함수
}

export function CategoryFilter({ categories, selected, onSelect, getLabel }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(cat => {
        const label = getLabel ? getLabel(cat) : cat
        return (
          <button
            key={cat}
            className={`px-3 py- rounded-md border transition-all duration-200 ${
              selected === cat
                ? "bg-emerald-100 text-emerald-900 border-emerald-200 shadow" // 선택된 버튼: 연한 초록 + 그림자
                : "bg-white text-gray-700 border-gray-200 shadow-sm hover:shadow-md hover:bg-gray-50" // 선택 안됨: 흰색, 약한 그림자, 호버 시 살짝 강조
            }`}
            onClick={() => onSelect(cat)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
