"use client"

import { motion } from "framer-motion"
import { Clipboard, Move, Share2 } from "lucide-react"

const features = [
  {
    icon: Clipboard,
    title: "즉시 붙여넣기",
    description: "링크나 메모를 붙여넣으면 바로 예쁜 카드가 만들어져요.",
  },
  {
    icon: Move,
    title: "자유롭게 배치",
    description: "캔버스 위에서 드래그하여 원하는 곳에 놓으세요.",
  },
  {
    icon: Share2,
    title: "간편한 공유",
    description: "정리한 보드를 링크 하나로 누구에게든 공유할 수 있어요.",
  },
]

export function LandingFeatures() {
  return (
    <section className="border-t bg-secondary/30 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          왜 TinyBoard인가요?
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-6 text-center shadow-sm"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10">
                <f.icon className="size-5 text-primary" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
