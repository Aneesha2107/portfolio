import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SakuraPetals } from "@/components/sakura-petals"
import Image from "next/image"

export default function About() {
  const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
    { category: "Design", items: ["UI/UX Design", "Figma", "Motion Design", "Brand Strategy"] },
    { category: "Tools", items: ["Git", "Vercel", "VS Code", "Framer"] },
  ]

  return (
    <main className="min-h-screen relative">
      <SakuraPetals />

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/8 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted to-background py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="space-y-6 animate-slide-in-left">
                <h1 className="text-balance text-5xl font-bold text-primary md:text-6xl">About Kuromi</h1>
                <p className="text-balance text-lg leading-relaxed text-foreground/80">
                  I'm a mischievous creator blending gothic aesthetics with playful creativity. With a passion for
                  design and code, I craft digital experiences that are both beautiful and interactive.
                </p>
                <p className="text-foreground/70">
                  My journey started with a fascination for the intersection of art and technology. Every project is an
                  opportunity to push boundaries and create something meaningful.
                </p>
              </div>

              <div className="flex justify-center animate-slide-in-right">
                <div className="relative h-80 w-72">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent/20 to-primary/20 blur-2xl" />
                  <Image
                    src="/kuromi-about.jpg"
                    alt="Kuromi character sitting"
                    fill
                    className="animate-float relative object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="space-y-16">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="space-y-4 rounded-2xl border border-border bg-card p-8 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <h2 className="text-3xl font-bold text-primary">Creative Background</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Started my journey exploring design at the intersection of minimalism and personality. Each project is
                  an opportunity to create something unique and memorable. I believe in purposeful design that serves
                  both aesthetics and functionality.
                </p>
              </div>

              <div className="space-y-4 rounded-2xl border border-border bg-card p-8 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <h2 className="text-3xl font-bold text-primary">Philosophy</h2>
                <p className="text-foreground/70 leading-relaxed">
                  Code should be clean, design should be intentional, and every interaction should delight. I respect
                  the user while maintaining artistic expression. Quality over quantity, always.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-foreground">Technical Skills</h2>
              <div className="grid gap-8 md:grid-cols-3">
                {skills.map((skillGroup) => (
                  <div
                    key={skillGroup.category}
                    className="space-y-4 rounded-2xl border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
                  >
                    <h3 className="text-xl font-bold text-primary">{skillGroup.category}</h3>
                    <ul className="space-y-2">
                      {skillGroup.items.map((skill) => (
                        <li key={skill} className="flex items-center gap-2 text-foreground/70">
                          <span className="h-2 w-2 rounded-full bg-primary" />
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  )
}
