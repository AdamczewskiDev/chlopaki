'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { services } from '@/content/services'
import { motion } from 'framer-motion'

export function ServicesSection() {
  return (
    <section id="oferta" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
          Zorganizujemy całe show
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Oferta
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  id={service.id}
                  className="bg-card border-white/10 hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer h-full"
                >
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-4">
                      <Icon className="w-12 h-12 text-primary" />
                    </div>
                    <CardTitle className="text-white text-xl">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-center">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>

        {/* Service Details Sections */}
        <div className="mt-20 space-y-16">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div key={`details-${service.id}`} className="max-w-4xl mx-auto">
                <div className="flex items-center gap-4 mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                  <h3 className="text-3xl font-bold text-white">
                    {service.title === 'Nagłośnienie'
                      ? 'Nagłośnienie imprez plenerowych, bankietów, pokazów mody i konferencji'
                      : service.title === 'Oświetlenie sceniczne'
                        ? 'Wynajem oświetlenia estradowego i scen estradowych'
                        : service.title}
                  </h3>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {service.details}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

