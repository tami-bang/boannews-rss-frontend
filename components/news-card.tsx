"use client"

import { Calendar, ExternalLink, Sparkles } from "lucide-react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

interface NewsCardProps {
  title: string
  link: string
  category: string
  pubDate: string
  isLatest?: boolean
}

const CATEGORY_COLORS: Record<string, string> = {
  SECURITY: "bg-emerald-100 text-emerald-700",
  IT: "bg-blue-100 text-blue-700",
  SAFETY: "bg-orange-100 text-orange-700",
  SecurityWorld: "bg-purple-100 text-purple-700",
  사건·사고: "bg-red-100 text-red-700",
  공공·정책: "bg-teal-100 text-teal-700",
}

function formatDate(dateString: string) {
  const date = new Date(dateString)
  return date.toLocaleDateString("ko-KR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function NewsCard({ title, link, category, pubDate, isLatest }: NewsCardProps) {
  const categoryColor = CATEGORY_COLORS[category] || "bg-gray-100 text-gray-700"

  return (
    <Card
      className={`group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-emerald-300 ${
        isLatest ? "ring-2 ring-emerald-400 ring-offset-2" : ""
      }`}
    >
      {isLatest && (
        <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs px-2 py-1 rounded-bl-lg flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          최신
        </div>
      )}
      <CardHeader className="pb-2">
        <span className={`inline-flex w-fit px-2.5 py-1 rounded-full text-xs font-medium ${categoryColor}`}>
          {category}
        </span>
      </CardHeader>
      <CardContent className="space-y-3">
        <a href={link} target="_blank" rel="noopener noreferrer" className="block group/link">
          <h3 className="font-semibold text-foreground leading-snug line-clamp-2 group-hover/link:text-emerald-600 transition-colors">
            {title}
          </h3>
          <ExternalLink className="inline-block w-4 h-4 ml-1 opacity-0 group-hover/link:opacity-100 text-emerald-500 transition-opacity" />
        </a>
        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{formatDate(pubDate)}</span>
        </div>
      </CardContent>
    </Card>
  )
}
