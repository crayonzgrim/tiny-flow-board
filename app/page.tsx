import Link from "next/link"
import { Button } from "@/components/ui/button"
import { LandingHero } from "@/components/landing/landing-hero"
import { LandingFeatures } from "@/components/landing/landing-features"
import { LandingPreview } from "@/components/landing/landing-preview"
import { LandingCta } from "@/components/landing/landing-cta"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Nav */}
      <nav className="sticky top-0 z-50 flex items-center justify-between border-b bg-background/80 px-6 py-3 backdrop-blur-sm">
        <span className="text-lg font-bold">TinyBoard</span>
        <Link href="/dashboard">
          <Button size="sm" className="rounded-xl">
            시작하기
          </Button>
        </Link>
      </nav>

      <LandingHero />
      <LandingFeatures />
      <LandingPreview />
      <LandingCta />

      {/* Footer */}
      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <p>TinyBoard — 정리가 즐거워지는 미니 캔버스</p>
      </footer>
    </div>
  )
}
