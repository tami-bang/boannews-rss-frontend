"use client"

import { Shield } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-gradient-to-b from-white/95 to-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/80 shadow-sm">
      <div className="container mx-auto px-4 py-5 flex items-center gap-4">
        {/* 아이콘 */}
        <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-emerald-500 text-white shadow-md">
          <Shield className="w-7 h-6.5" />
        </div>

        {/* 타이틀 영역 */}
        <div>
          <h1
            className="text-2xl font-black text-emerald-700"
            style={{
              textShadow: "1px 1px 2px rgba(0,0,0,0.1)"
            }}
          >
            BoanNews RSS
          </h1>
          <p className="text-sm text-gray-500">by tami-bang</p>
        </div>
      </div>
    </header>
  )
}
