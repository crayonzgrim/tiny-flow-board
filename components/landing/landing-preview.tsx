"use client"

import { motion } from "framer-motion"

const mockCards = [
  { x: 40, y: 30, w: 180, label: "React 공식 문서", type: "link", color: "bg-blue-50 border-blue-200" },
  { x: 250, y: 60, w: 160, label: "디자인 레퍼런스", type: "text", color: "bg-amber-50 border-amber-200" },
  { x: 120, y: 160, w: 200, label: "프로젝트 아이디어", type: "text", color: "bg-green-50 border-green-200" },
  { x: 350, y: 140, w: 150, label: "참고 이미지", type: "image", color: "bg-purple-50 border-purple-200" },
]

export function LandingPreview() {
  return (
    <section className="px-4 py-20">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-bold sm:text-3xl">
          캔버스 위에서 자유롭게
        </h2>
        <p className="mt-2 text-muted-foreground">
          카드를 원하는 곳에 배치하고, 한눈에 정리하세요
        </p>

        {/* Mock canvas */}
        <div className="relative mx-auto mt-10 h-72 overflow-hidden rounded-2xl border bg-card shadow-lg sm:h-80">
          {/* Dot grid */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage: "radial-gradient(circle, #ccc 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />
          {mockCards.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.12 }}
              className={`absolute rounded-xl border p-3 shadow-sm ${card.color}`}
              style={{ left: card.x, top: card.y, width: card.w }}
            >
              <span className="text-xs font-medium">{card.label}</span>
              <span className="mt-1 block text-[10px] text-muted-foreground">{card.type}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
