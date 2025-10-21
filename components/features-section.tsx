"use client"

import { useEffect, useRef, useState } from "react"
import { Shield, Clock, CreditCard, Headphones, FileCheck, TrendingUp } from "lucide-react"

const features = [
  {
    icon: Shield,
    title: "Гарантия качества",
    description: "Все работы выполняются с соблюдением строительных норм и стандартов",
  },
  {
    icon: Clock,
    title: "Сдача в срок",
    description: "Строгое соблюдение сроков строительства и сдачи объектов",
  },
  {
    icon: CreditCard,
    title: "Гибкая рассрочка",
    description: "Рассрочка до 36 месяцев без процентов и первоначального взноса",
  },
  {
    icon: Headphones,
    title: "Поддержка 24/7",
    description: "Консультации и помощь на всех этапах покупки и после",
  },
  {
    icon: FileCheck,
    title: "Юридическая чистота",
    description: "Полное юридическое сопровождение сделки и оформление документов",
  },
  {
    icon: TrendingUp,
    title: "Выгодные инвестиции",
    description: "Недвижимость в перспективных районах с высоким потенциалом роста",
  },
]

export function FeaturesSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="features" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            Преимущества
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
            Почему выбирают Dominant Plus
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Мы создаём не просто дома, а пространства для счастливой жизни
          </p>
        </div>

        {/* Features Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 ${isVisible ? "animate-scale-in" : "opacity-0"}`}>
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card border border-border rounded-2xl p-8 hover:shadow-2xl hover:border-primary/50 transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
