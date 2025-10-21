import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NewsPage() {
  const news = [
    {
      id: 1,
      title: "Начало строительства ЖК STELLAR",
      date: "15 января 2025",
      category: "Новости компании",
      image: "/construction-site-beginning.jpg",
      excerpt:
        "Мы рады сообщить о начале строительства нового жилого комплекса STELLAR на пересечении улиц Боконбаева и Киевская...",
    },
    {
      id: 2,
      title: "ORION: старт продаж квартир",
      date: "10 января 2025",
      category: "Акции",
      image: "/modern-luxury-residential-building-orion.jpg",
      excerpt: "Открыты продажи квартир в премиальном жилом доме ORION. Специальные условия для первых покупателей...",
    },
    {
      id: 3,
      title: "Новогодние скидки до 15%",
      date: "25 декабря 2024",
      category: "Акции",
      image: "/new-year-sale-real-estate.jpg",
      excerpt: "Встречайте Новый год в новой квартире! Специальные скидки и условия рассрочки для всех проектов...",
    },
    {
      id: 4,
      title: "Завершено строительство ЖК HORIZON",
      date: "20 декабря 2024",
      category: "Новости компании",
      image: "/completed-modern-residential-building.jpg",
      excerpt: "Успешно завершено строительство жилого комплекса HORIZON. Все квартиры сданы в срок...",
    },
    {
      id: 5,
      title: "Dominant Plus — лучший застройщик 2024",
      date: "15 декабря 2024",
      category: "Награды",
      image: "/award-ceremony-real-estate.jpg",
      excerpt: "Наша компания получила престижную награду как лучший застройщик года по версии...",
    },
    {
      id: 6,
      title: "Новые технологии в строительстве",
      date: "1 декабря 2024",
      category: "Статьи",
      image: "/modern-construction-technology.jpg",
      excerpt: "Рассказываем о современных технологиях, которые мы применяем в наших проектах...",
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
              Новости
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in-up">
              Последние новости и события
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up">
              Будьте в курсе всех событий компании Dominant Plus
            </p>
          </div>
        </div>
      </section>

      {/* Featured News */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 items-center bg-card rounded-3xl overflow-hidden border border-border animate-scale-in">
            <div className="relative h-[400px] lg:h-[500px]">
              <img
                src={news[0].image || "/placeholder.svg"}
                alt={news[0].title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-8 lg:p-12 space-y-6">
              <div className="flex items-center gap-4 text-sm">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full font-medium">
                  {news[0].category}
                </span>
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  {news[0].date}
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground leading-tight">
                {news[0].title}
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{news[0].excerpt}</p>
              <Button className="bg-primary hover:bg-primary/90 gap-2">
                Читать полностью
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.slice(1).map((item, index) => (
              <article
                key={item.id}
                className="group bg-card rounded-2xl overflow-hidden border border-border hover:border-primary transition-all duration-300 hover:shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-[240px] overflow-hidden">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="px-2.5 py-1 bg-primary/10 text-primary rounded-full font-medium">
                      {item.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground leading-tight group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">{item.excerpt}</p>
                  <Button variant="ghost" size="sm" className="gap-2 group-hover:gap-3 transition-all p-0">
                    Читать далее
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </main>
  )
}
