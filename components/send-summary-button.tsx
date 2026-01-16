"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Loader2, CheckCircle2, XCircle } from "lucide-react"

interface SendSummaryButtonProps {
  apiBaseUrl: string
}

type SendStatus = "idle" | "sending" | "success" | "error"

export function SendSummaryButton({ apiBaseUrl }: SendSummaryButtonProps) {
  const [status, setStatus] = useState<SendStatus>("idle")

  async function handleSend() {
    setStatus("sending")
    try {
      const response = await fetch(`${apiBaseUrl}/send-summary`, {
        method: "POST",
      })
      if (!response.ok) {
        throw new Error("발송 실패")
      }
      setStatus("success")
      setTimeout(() => setStatus("idle"), 3000)
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 3000)
    }
  }

  const statusConfig = {
    idle: {
      icon: Mail,
      text: "일간 요약 메일 발송",
      className: "bg-emerald-500 hover:bg-emerald-600 text-white",
    },
    sending: {
      icon: Loader2,
      text: "발송 중...",
      className: "bg-emerald-400 text-white cursor-not-allowed",
    },
    success: {
      icon: CheckCircle2,
      text: "발송 완료!",
      className: "bg-emerald-600 text-white",
    },
    error: {
      icon: XCircle,
      text: "발송 실패",
      className: "bg-red-500 text-white",
    },
  }

  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <Button
      onClick={handleSend}
      disabled={status === "sending"}
      className={`transition-all duration-300 ${config.className}`}
    >
      <Icon className={`w-4 h-4 mr-2 ${status === "sending" ? "animate-spin" : ""}`} />
      {config.text}
    </Button>
  )
}
