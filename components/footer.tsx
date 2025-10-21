import Link from "next/link"
import { Instagram, Facebook, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#FF6B35] via-[#FF8C42] to-[#FFA07A] flex items-center justify-center">
                <span className="text-white font-bold text-lg">D+</span>
              </div>
              <div>
                <div className="font-serif text-lg font-bold">dominant.plus</div>
                <div className="text-xs text-background/70">Строительная компания</div>
              </div>
            </div>
            <p className="text-sm text-background/70 leading-relaxed mb-4">
              Создаём премиальное жильё для комфортной жизни в Бишкеке
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/dominant.plus"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-background/20 flex items-center justify-center transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Навигация</h4>
            <ul className="space-y-3">
              <li>
                <Link href="#about" className="text-sm text-background/70 hover:text-background transition-colors">
                  О компании
                </Link>
              </li>
              <li>
                <Link href="#projects" className="text-sm text-background/70 hover:text-background transition-colors">
                  Проекты
                </Link>
              </li>
              <li>
                <Link href="#features" className="text-sm text-background/70 hover:text-background transition-colors">
                  Преимущества
                </Link>
              </li>
              <li>
                <Link
                  href="#testimonials"
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  Отзывы
                </Link>
              </li>
              <li>
                <Link href="#contact" className="text-sm text-background/70 hover:text-background transition-colors">
                  Контакты
                </Link>
              </li>
            </ul>
          </div>

          {/* Projects */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Проекты</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Жилой дом ORION
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  ЖК STELLAR
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                  Резиденция PREMIUM
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li className="text-sm text-background/70">г. Бишкек, ул. Боконбаева 115</li>
              <li>
                <a
                  href="tel:+996552800500"
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  +996 552 800 500
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@dominant.plus"
                  className="text-sm text-background/70 hover:text-background transition-colors"
                >
                  info@dominant.plus
                </a>
              </li>
              <li className="text-sm text-background/70">Пн-Вс: 9:00 - 20:00</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-background/70">© 2025 Dominant Plus. Все права защищены.</p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                Политика конфиденциальности
              </Link>
              <Link href="#" className="text-sm text-background/70 hover:text-background transition-colors">
                Условия использования
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
