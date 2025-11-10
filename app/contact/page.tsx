"use client"

import type React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SakuraPetals } from "@/components/sakura-petals"
import { useState } from "react"
import Image from "next/image"

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setSubmitted(true)
    setFormData({ name: "", email: "", message: "" })
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <main className="min-h-screen bg-background kuromi-bg-pattern relative">
  <SakuraPetals />

      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-primary/6 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        <Navbar />

        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-muted to-background py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-center gap-12 md:grid-cols-2">
              <div className="space-y-4 animate-slide-in-left">
                <h1 className="text-balance text-5xl font-bold text-primary md:text-6xl">Let's Create Together</h1>
                <p className="text-lg text-foreground/70">
                  Have a project in mind? I'd love to hear about your ideas and discuss how we can bring them to life.
                </p>
              </div>

              <div className="flex justify-center animate-slide-in-right">
                <div className="relative h-80 w-72">
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl" />
                  <Image
                    src="/kuromi-contact.jpg"
                    alt="Kuromi character waving"
                    fill
                    className="animate-float relative object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-6 py-20">
          <div className="grid gap-12 md:grid-cols-3">
            <div className="space-y-8 md:col-span-1">
              <div className="space-y-4 rounded-2xl border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="text-3xl">📧</div>
                <div>
                  <h3 className="font-semibold text-foreground">Email</h3>
                  <p className="text-sm text-primary hover:underline">hello@kuromi.dev</p>
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="text-3xl">𝕏</div>
                <div>
                  <h3 className="font-semibold text-foreground">Twitter</h3>
                  <p className="text-sm text-primary hover:underline">@KuromiDesigns</p>
                </div>
              </div>

              <div className="space-y-4 rounded-2xl border border-border bg-card p-6 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10">
                <div className="text-3xl">💼</div>
                <div>
                  <h3 className="font-semibold text-foreground">LinkedIn</h3>
                  <p className="text-sm text-primary hover:underline">/in/kuromi-dev</p>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6 rounded-2xl border border-border bg-card p-8 md:col-span-2"
            >
              {submitted && (
                <div className="rounded-lg border border-primary/50 bg-primary/10 p-4 text-primary">
                  Thank you for reaching out! I'll get back to you soon.
                </div>
              )}

              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-foreground">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-semibold text-foreground">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-semibold text-foreground">
                  Project Details
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground placeholder-foreground/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Tell me about your project, goals, and timeline..."
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition-all hover:bg-accent hover:shadow-lg hover:shadow-primary/20 active:scale-95"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        <Footer />
      </div>
    </main>
  )
}
