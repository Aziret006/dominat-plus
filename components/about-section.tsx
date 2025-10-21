"use client"

import { useEffect, useRef, useState } from "react"
import { Building2, Award, Users, TrendingUp } from "lucide-react"

const stats = [
  { icon: Building2, value: "15+", label: "Реализованных проектов" },
  { icon: Award, value: "10", label: "Лет на рынке" },
  { icon: Users, value: "500+", label: "Довольных клиентов" },
  { icon: TrendingUp, value: "100%", label: "Качество строительства" },
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              О компании
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Dominant Plus — надёжный застройщик премиального жилья
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Мы создаём современные жилые комплексы, которые сочетают в себе качество, комфорт и стиль. Каждый наш
              проект — это результат тщательной работы профессиональной команды архитекторов, инженеров и строителей.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Наша миссия — предоставить каждой семье возможность жить в комфортном, безопасном и современном доме с
              развитой инфраструктурой.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="font-medium">Лицензированная компания</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="font-medium">Гарантия качества</span>
              </div>
              <div className="flex items-center gap-2 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="font-medium">Прозрачные условия</span>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className={`grid grid-cols-2 gap-6 ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <stat.icon className="w-7 h-7 text-primary" />
                </div>
                <div className="font-serif text-4xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-sm text-muted-foreground leading-snug">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
