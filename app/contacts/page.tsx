import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingCTA } from "@/components/floating-cta"
import { ContactSection } from "@/components/contact-section"
import { MapPin, Phone, Mail, Clock } from "lucide-react"

export default function ContactsPage() {
  const offices = [
    {
      title: "Главный офис",
      address: "г. Бишкек, ул. Боконбаева 115",
      phone: "+996 552 800 500",
      email: "info@dominant.plus",
      hours: "Пн-Пт: 9:00 - 18:00, Сб: 10:00 - 16:00",
    },
    {
      title: "Офис продаж ORION",
      address: "г. Бишкек, ул. Медерова / Элебаева",
      phone: "+996 552 800 501",
      email: "orion@dominant.plus",
      hours: "Ежедневно: 10:00 - 19:00",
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
              Контакты
            </div>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight text-balance animate-fade-in-up">
              Свяжитесь с нами
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed animate-fade-in-up">
              Мы всегда рады ответить на ваши вопросы и помочь с выбором квартиры
            </p>
          </div>
        </div>
      </section>

      {/* Offices Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {offices.map((office, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:shadow-xl animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="font-serif text-2xl font-bold text-foreground mb-6">{office.title}</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Адрес</div>
                      <div className="font-medium text-foreground">{office.address}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Телефон</div>
                      <a
                        href={`tel:${office.phone.replace(/\s/g, "")}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {office.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Email</div>
                      <a
                        href={`mailto:${office.email}`}
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        {office.email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-1">Режим работы</div>
                      <div className="font-medium text-foreground">{office.hours}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Map */}
          <div className="rounded-3xl overflow-hidden border border-border h-[500px] animate-scale-in">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2924.0861614890845!2d74.60638931549!3d42.87446790915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDLCsDUyJzI4LjEiTiA3NMKwMzYnMjcuMCJF!5e0!3m2!1sru!2skg!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <ContactSection />

      <Footer />
      <FloatingCTA />
    </main>
  )
}
