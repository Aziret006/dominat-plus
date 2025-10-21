import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { Button } from "@/components/ui/button"
import { MapPin, Home, Calendar, ArrowRight, Filter } from "lucide-react"

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      name: "Жилой дом ORION",
      location: "Медерова / Элебаева",
      status: "В продаже",
      area: "45-120 м²",
      deadline: "2025",
      price: "от 65 000 $",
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
      price: "от 70 000 $",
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
      price: "от 85 000 $",
      image: "/luxury-apartment-complex-with-modern-architecture.jpg",
      description: "Элитный жилой комплекс для тех, кто ценит комфорт и престиж",
      features: ["Консьерж-сервис", "SPA-зона", "Панорамный лифт", "Охраняемая территория"],
    },
    {
      id: 4,
      name: "ЖК HORIZON",
      location: "Чуй / Московская",
      status: "Завершён",
      area: "40-110 м²",
      deadline: "2024",
      price: "Продано",
      image: "/completed-modern-residential-building.jpg",
      description: "Успешно реализованный проект с высоким уровнем комфорта",
      features: ["Сдан в срок", "Все квартиры проданы", "Довольные жильцы", "Развитая инфраструктура"],
    },
    {
      id: 5,
      name: "ЖК VICTORY",
      location: "Ибраимова / Токтогула",
      status: "Завершён",
      area: "55-125 м²",
      deadline: "2023",
      price: "Продано",
      image: "/modern-apartment-building-exterior.jpg",
      description: "Один из наших первых премиальных проектов",
      features: ["Качественная отделка", "Удобная планировка", "Центр города", "Парковка"],
    },
    {
      id: 6,
      name: "ЖК SUNRISE",
      location: "Медерова / Боконбаева",
      status: "Строится",
      area: "48-115 м²",
      deadline: "2026",
      price: "от 68 000 $",
      image: "/contemporary-residential-complex.jpg",
      description: "Современный жилой комплекс с видом на горы",
      features: ["Панорамный вид", "Детская площадка", "Закрытая территория", "Рассрочка"],
    },
  ]

  return (
    <main className="min-h-screen">
      <Header />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-secondary/30 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6 animate-fade-in-up">
              Наши проекты
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in-up">
              Портфолио реализованных и текущих проектов
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up">
              Более 50 жилых комплексов построено за 15 лет работы
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            <Button variant="default" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              Все проекты
            </Button>
            <Button variant="outline" size="sm">
              В продаже
            </Button>
            <Button variant="outline" size="sm">
              Строится
            </Button>
            <Button variant="outline" size="sm">
              Завершён
            </Button>
            <Button variant="outline" size="sm">
              Проектирование
            </Button>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-[280px] overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/95 backdrop-blur-sm rounded-full text-xs font-medium text-foreground shadow-lg">
                    {project.status}
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Home className="w-4 h-4 text-primary" />
                      {project.area}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      Сдача: {project.deadline}
                    </div>
                  </div>
                  <div className="pt-4 border-t border-border flex items-center justify-between">
                    <div className="font-serif text-xl font-bold text-primary">{project.price}</div>
                    <Button size="sm" variant="ghost" className="gap-2 group-hover:gap-3 transition-all">
                      Подробнее
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </main>
  )
}
