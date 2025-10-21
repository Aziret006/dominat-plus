"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { MapPin, Home, Calendar, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"

const projects = [
  {
    id: 1,
    name: "Жилой дом ORION",
    location: "Медерова / Элебаева",
    status: "В продаже",
    area: "45-120 м²",
    deadline: "2025",
    image: "/modern-luxury-residential-building-orion.jpg",
    description: "Премиальный жилой комплекс с современными планировками и развитой инфраструктурой",
    features: ["Рассрочка до 36 мес", "Бартер доступен", "Панорамные окна", "Подземная парковка"],
  },
  {
    id: 2,
    name: "Жилой комплекс STELLAR",
    location: "Боконбаева / Киевская",
    status: "Строится",
    area: "50-130 м²",
    deadline: "2026",
    image: "/modern-residential-complex-with-glass-facade.jpg",
    description: "Инновационный жилой комплекс с умными технологиями и экологичными решениями",
    features: ["Умный дом", "Зелёный двор", "Фитнес-центр", "Детский сад"],
  },
  {
    id: 3,
    name: "Резиденция PREMIUM",
    location: "Ахунбаева / Токтогула",
    status: "Проектирование",
    area: "60-150 м²",
    deadline: "2027",
    image: "/luxury-apartment-complex-with-modern-architecture.jpg",
    description: "Элитный жилой комплекс для тех, кто ценит комфорт и престиж",
    features: ["Консьерж-сервис", "SPA-зона", "Панорамный лифт", "Охраняемая территория"],
  },
]

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveProject((prev) => (prev + 1) % projects.length)
    }, 2000)

    return () => clearInterval(interval)
  }, [])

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

  const nextProject = () => {
    setActiveProject((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setActiveProject((prev) => (prev - 1 + projects.length) % projects.length)
  }

  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            Наши проекты
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
            Современные жилые комплексы для комфортной жизни
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Каждый проект создан с учётом потребностей современной семьи и отвечает высоким стандартам качества
          </p>
        </div>

        {/* Project Showcase */}
        <div className={`${isVisible ? "animate-scale-in" : "opacity-0"}`}>
          <div className="relative">
            <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
              {/* Project Image */}
              <div className="relative h-[500px] rounded-3xl overflow-hidden group">
                <img
                  key={activeProject}
                  src={projects[activeProject].image || "/placeholder.svg"}
                  alt={projects[activeProject].name}
                  className="w-full h-full object-cover transition-all duration-700 animate-fade-in"
                />
                <div className="absolute top-6 right-6 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full text-sm font-medium text-foreground shadow-lg">
                  {projects[activeProject].status}
                </div>
              </div>

              {/* Project Details */}
              <div key={activeProject} className="space-y-6 animate-fade-in">
                <div>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {projects[activeProject].name}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    {projects[activeProject].description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Адрес</div>
                      <div className="font-medium text-foreground">{projects[activeProject].location}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Home className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Площадь</div>
                      <div className="font-medium text-foreground">{projects[activeProject].area}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Сдача</div>
                      <div className="font-medium text-foreground">{projects[activeProject].deadline}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-sm font-medium text-foreground">Преимущества:</div>
                  <div className="grid grid-cols-2 gap-3">
                    {projects[activeProject].features.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                <Button size="lg" className="bg-primary hover:bg-primary/90 gap-2">
                  Узнать подробнее
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <button
              onClick={prevProject}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all hover:scale-110"
              aria-label="Предыдущий проект"
            >
              <ChevronLeft className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={nextProject}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm shadow-lg flex items-center justify-center hover:bg-white transition-all hover:scale-110"
              aria-label="Следующий проект"
            >
              <ChevronRight className="w-6 h-6 text-foreground" />
            </button>
          </div>

          <div className="flex gap-3 justify-center mt-8">
            {projects.map((project, index) => (
              <button
                key={project.id}
                onClick={() => setActiveProject(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeProject === index ? "w-12 bg-primary" : "w-2 bg-border hover:bg-primary/50"
                }`}
                aria-label={`Перейти к ${project.name}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
