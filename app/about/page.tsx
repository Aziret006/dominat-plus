import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { Award, Target, TrendingUp, Shield } from "lucide-react"

export default function AboutPage() {
  const stats = [
    { value: "15+", label: "Лет на рынке" },
    { value: "50+", label: "Реализованных проектов" },
    { value: "2000+", label: "Довольных клиентов" },
    { value: "100%", label: "Качество работ" },
  ]

  const values = [
    {
      icon: Target,
      title: "Надёжность",
      description: "Мы выполняем все обязательства в срок и гарантируем качество на каждом этапе строительства",
    },
    {
      icon: Award,
      title: "Качество",
      description: "Используем только проверенные материалы и работаем с лучшими подрядчиками",
    },
    {
      icon: TrendingUp,
      title: "Инновации",
      description: "Применяем современные технологии и архитектурные решения в каждом проекте",
    },
    {
      icon: Shield,
      title: "Прозрачность",
      description: "Открытое ценообразование и полная отчётность на всех этапах сотрудничества",
    },
  ]

  const team = [
    {
      name: "Алексей Иванов",
      position: "Генеральный директор",
      image: "/professional-businessman-portrait.jpg",
    },
    {
      name: "Мария Петрова",
      position: "Главный архитектор",
      image: "/professional-female-architect.jpg",
    },
    {
      name: "Дмитрий Сидоров",
      position: "Руководитель отдела продаж",
      image: "/professional-sales-manager.jpg",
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
              О компании
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in-up">
              Строим будущее вместе с вами
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up">
              Dominant Plus — это команда профессионалов с 15-летним опытом в строительстве жилых комплексов
              премиум-класса в Бишкеке
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-scale-in">
                <div className="font-serif text-5xl md:text-6xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm md:text-base opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-fade-in-up">
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground leading-tight">Наша история</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Компания Dominant Plus была основана в 2010 году группой опытных строителей и архитекторов, объединённых
                общей целью — создавать качественное и доступное жильё для жителей Бишкека.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                За годы работы мы реализовали более 50 проектов, построили тысячи квадратных метров жилья и помогли
                сотням семей обрести дом мечты. Наш опыт и репутация говорят сами за себя.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Сегодня мы продолжаем развиваться, внедряя инновационные технологии и современные архитектурные решения,
                оставаясь верными нашим принципам качества и надёжности.
              </p>
            </div>
            <div className="relative h-[500px] rounded-3xl overflow-hidden animate-scale-in">
              <img
                src="/modern-construction-site-with-cranes.jpg"
                alt="Строительство"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Наши ценности
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Принципы, которыми мы руководствуемся в работе
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:shadow-lg animate-fade-in-up"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-bold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Наша команда
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Профессионалы, которые воплощают ваши мечты в реальность
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="group animate-scale-in">
                <div className="relative h-[400px] rounded-2xl overflow-hidden mb-6">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{member.name}</h3>
                <p className="text-muted-foreground">{member.position}</p>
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
