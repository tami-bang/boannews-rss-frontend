"use client"

import { Button } from "@/components/ui/button"

interface CategoryFilterProps {
  categories: string[]
  selected: string
  onSelect: (category: string) => void
}

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selected === category ? "default" : "outline"}
          size="sm"
          onClick={() => onSelect(category)}
          className={`transition-all ${
            selected === category
              ? "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-500"
              : "hover:border-emerald-400 hover:text-emerald-600"
          }`}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
