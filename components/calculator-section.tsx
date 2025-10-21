"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Calculator } from "lucide-react"

export function CalculatorSection() {
  const [price, setPrice] = useState(5000000)
  const [initialPayment, setInitialPayment] = useState(0)
  const [months, setMonths] = useState(36)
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

  const monthlyPayment = Math.round((price - initialPayment) / months)
  const formatNumber = (num: number) => num.toLocaleString("ru-RU")

  return (
    <section id="calculator" ref={sectionRef} className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className={`${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
              Калькулятор рассрочки
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight text-balance">
              Рассчитайте свой ежемесячный платёж
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              Мы предлагаем гибкие условия рассрочки до 36 месяцев без процентов и скрытых комиссий. Используйте
              калькулятор, чтобы узнать размер ежемесячного платежа.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Без процентов и переплат</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Без первоначального взноса</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Возможность досрочного погашения</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>Бартер доступен</span>
              </div>
            </div>
          </div>

          {/* Calculator */}
          <div className={`${isVisible ? "animate-scale-in" : "opacity-0"}`}>
            <div className="bg-card border border-border rounded-3xl p-8 shadow-xl">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Calculator className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-foreground">Калькулятор</h3>
              </div>

              <div className="space-y-8">
                {/* Price */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-sm font-medium text-foreground">Стоимость квартиры</label>
                    <span className="font-serif text-xl font-bold text-primary">{formatNumber(price)} сом</span>
                  </div>
                  <Slider
                    value={[price]}
                    onValueChange={(value) => setPrice(value[0])}
                    min={3000000}
                    max={15000000}
                    step={100000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>3 млн</span>
                    <span>15 млн</span>
                  </div>
                </div>

                {/* Initial Payment */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-sm font-medium text-foreground">Первоначальный взнос</label>
                    <span className="font-serif text-xl font-bold text-primary">
                      {formatNumber(initialPayment)} сом
                    </span>
                  </div>
                  <Slider
                    value={[initialPayment]}
                    onValueChange={(value) => setInitialPayment(value[0])}
                    min={0}
                    max={price * 0.5}
                    step={100000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>0 сом</span>
                    <span>{formatNumber(Math.round(price * 0.5))} сом</span>
                  </div>
                </div>

                {/* Months */}
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <label className="text-sm font-medium text-foreground">Срок рассрочки</label>
                    <span className="font-serif text-xl font-bold text-primary">{months} мес</span>
                  </div>
                  <Slider
                    value={[months]}
                    onValueChange={(value) => setMonths(value[0])}
                    min={6}
                    max={36}
                    step={6}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground mt-2">
                    <span>6 мес</span>
                    <span>36 мес</span>
                  </div>
                </div>

                {/* Result */}
                <div className="bg-primary/5 rounded-2xl p-6 border-2 border-primary/20">
                  <div className="text-sm text-muted-foreground mb-2">Ежемесячный платёж</div>
                  <div className="font-serif text-4xl font-bold text-primary mb-4">
                    {formatNumber(monthlyPayment)} сом
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90" size="lg">
                    Оставить заявку
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
