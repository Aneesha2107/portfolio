"use client"
import { SakuraPetals } from "@/components/sakura-petals"
import Image from "next/image"
import { useState } from "react"

export function Hero() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <main className=" max-h-screen relative">
      <SakuraPetals />
    <section className="relative overflow-hidden bg-gradient-to-b from-background via-background to-muted py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid items-center gap-8 md:gap-12 md:grid-cols-2">
          <div className="space-y-4 md:space-y-6 animate-slide-in-left">
            <div className="space-y-3 md:space-y-4">
              <h1 className="text-balance text-3xl md:text-5xl lg:text-6xl font-bold leading-tight text-white">
                Hello, I'm <span className="text-white">Kuromi</span>
              </h1>
              <p className="text-balance text-base md:text-lg lg:text-xl leading-relaxed text-foreground/70">
                A creative developer blending mischievous design with cutting-edge technology. I craft digital
                experiences that are bold, beautiful, and unforgettable.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 md:gap-4 pt-2 md:pt-4">
              <button className="rounded-lg bg-primary px-6 md:px-8 py-2 md:py-3 font-semibold text-sm md:text-base text-primary-foreground transition-all hover:bg-accent hover:shadow-lg hover:shadow-primary/20">
                View My Work
              </button>
              <button className="rounded-lg border-2 border-primary px-6 md:px-8 py-2 md:py-3 font-semibold text-sm md:text-base text-primary transition-all hover:bg-primary hover:text-primary-foreground">
                Learn More
              </button>
            </div>

            <div className="flex gap-6 md:gap-8 pt-4 md:pt-8">
              <div>
                <div className="text-xl md:text-2xl font-bold text-primary">50+</div>
                <div className="text-xs md:text-sm text-foreground/60">Projects</div>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-primary">100%</div>
                <div className="text-xs md:text-sm text-foreground/60">Satisfaction</div>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-primary">5+</div>
                <div className="text-xs md:text-sm text-foreground/60">Years</div>
              </div>
            </div>
          </div>

          <div className="flex justify-center animate-slide-in-right">
            <div
              className="relative h-72 w-64 md:h-96 md:w-80 cursor-pointer"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div
                className={`absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/10 to-accent/10 blur-2xl transition-all duration-300 ${isHovered ? "blur-3xl from-primary/20 to-accent/20" : ""}`}
              />
              <div
                className={`animate-glow-pulse relative h-full w-full transition-all duration-300 ${isHovered ? "scale-110 animate-none" : ""}`}
              >
                <Image
                  src="https://media.discordapp.net/attachments/1375952821140193352/1437866303930236978/b1947450a6a5f8eacdd349f0c99b2698.jpg?ex=6914ccd9&is=69137b59&hm=65b3ec773b1f47e124acee90830feea10fb0c9f5d7d89c16259d980f00a2b48a&=&format=webp&width=919&height=910"
                  alt="Kuromi character illustration"
                  fill
                  className={`object-contain transition-all duration-300 ${isHovered ? "rotate-8 drop-shadow-2xl" : "animate-float"}`}
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-16 md:pt-24">
          <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-3">
            <div className="rounded-xl border border-border bg-card p-4 md:p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
              <div className="mb-2 text-3xl md:text-4xl">🎨</div>
              <h3 className="mb-2 font-bold text-sm md:text-base text-foreground">Design</h3>
              <p className="text-xs md:text-sm text-foreground/70">Modern, elegant interfaces with a playful edge.</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 md:p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
              <div className="mb-2 text-3xl md:text-4xl">⚡</div>
              <h3 className="mb-2 font-bold text-sm md:text-base text-foreground">Development</h3>
              <p className="text-xs md:text-sm text-foreground/70">Fast, responsive, and highly interactive.</p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 md:p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
              <div className="mb-2 text-3xl md:text-4xl">✨</div>
              <h3 className="mb-2 font-bold text-sm md:text-base text-foreground">Experience</h3>
              <p className="text-xs md:text-sm text-foreground/70">Every detail crafted for user delight.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </main>
  )
}
