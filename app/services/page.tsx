import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { Building2, Hammer, FileText, Key, Wrench, Shield, CheckCircle } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      icon: Building2,
      title: "Строительство жилых комплексов",
      description: "Полный цикл строительства от проектирования до сдачи объекта",
      features: [
        "Современные архитектурные решения",
        "Качественные материалы",
        "Соблюдение сроков",
        "Гарантия качества",
      ],
    },
    {
      icon: FileText,
      title: "Проектирование",
      description: "Разработка индивидуальных проектов с учётом всех пожеланий",
      features: [
        "3D-визуализация проекта",
        "Согласование документации",
        "Оптимизация планировок",
        "Инженерные решения",
      ],
    },
    {
      icon: Key,
      title: "Продажа квартир",
      description: "Помощь в выборе и оформлении недвижимости",
      features: ["Рассрочка до 36 месяцев", "Бартер недвижимости", "Юридическое сопровождение", "Помощь с ипотекой"],
    },
    {
      icon: Hammer,
      title: "Отделочные работы",
      description: "Качественная отделка квартир под ключ",
      features: ["Дизайн-проект в подарок", "Европейские материалы", "Опытные мастера", "Гарантия 2 года"],
    },
    {
      icon: Wrench,
      title: "Инженерные системы",
      description: "Монтаж и обслуживание всех коммуникаций",
      features: ["Отопление и вентиляция", "Водоснабжение", "Электрика", "Умный дом"],
    },
    {
      icon: Shield,
      title: "Гарантийное обслуживание",
      description: "Поддержка после сдачи объекта",
      features: [
        "Гарантия на все работы",
        "Быстрое устранение недочётов",
        "Консультации специалистов",
        "Техническая поддержка",
      ],
    },
  ]

  const process = [
    {
      step: "01",
      title: "Консультация",
      description: "Обсуждаем ваши потребности и подбираем оптимальные варианты",
    },
    {
      step: "02",
      title: "Выбор проекта",
      description: "Показываем доступные квартиры и помогаем определиться",
    },
    {
      step: "03",
      title: "Оформление",
      description: "Заключаем договор и оформляем все необходимые документы",
    },
    {
      step: "04",
      title: "Строительство",
      description: "Держим вас в курсе всех этапов строительства",
    },
    {
      step: "05",
      title: "Сдача объекта",
      description: "Передаём ключи и все документы на квартиру",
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
              Наши услуги
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in-up">
              Полный спектр услуг в строительстве
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up">
              От проектирования до сдачи объекта — мы берём на себя все заботы
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:shadow-xl group animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Как мы работаем
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Простой и прозрачный процесс от первого звонка до получения ключей
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            {process.map((item, index) => (
              <div
                key={index}
                className="flex gap-6 mb-8 last:mb-0 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                    {item.step}
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-2">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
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
