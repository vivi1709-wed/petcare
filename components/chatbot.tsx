"use client"

import { useState } from "react"
import { MessageCircle, X, Minus } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)

  const chatbotUrl = "https://cdn.botpress.cloud/webchat/v3.6/shareable.html?configUrl=https://files.bpcontent.cloud/2026/01/28/11/20260128115303-WG99EHQ6.json"

  return (
    <>
      {/* Chatbot Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:scale-110 hover:shadow-xl"
          aria-label="Mở hộp thoại chat"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div 
          className={`fixed bottom-6 right-6 z-50 flex flex-col overflow-hidden rounded-xl bg-card shadow-2xl transition-all duration-300 ${
            isMinimized 
              ? "h-12 w-72" 
              : "h-[500px] w-[380px] md:h-[600px] md:w-[400px]"
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-primary px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5" />
              <span className="font-medium">PetCare Hỗ Trợ</span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => setIsMinimized(!isMinimized)}
                aria-label={isMinimized ? "Mở rộng" : "Thu nhỏ"}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => {
                  setIsOpen(false)
                  setIsMinimized(false)
                }}
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Chatbot iframe */}
          {!isMinimized && (
            <div className="flex-1">
              <iframe
                src={chatbotUrl}
                title="PetCare Chatbot"
                className="h-full w-full border-0"
                allow="microphone"
              />
            </div>
          )}
        </div>
      )}
    </>
  )
}
