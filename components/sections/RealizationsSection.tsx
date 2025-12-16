'use client'

import { Card, CardContent } from '@/components/ui/card'
import { realizations } from '@/content/realizations/data'
import { motion } from 'framer-motion'
import Image from 'next/image'

export function RealizationsSection() {
  return (
    <section id="realizacje" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
          Nasza działalność
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Realizacje
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {realizations.map((realization, index) => (
            <motion.div
              key={realization.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="bg-card border-white/10 overflow-hidden hover:scale-105 hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <div className="relative aspect-video bg-gradient-to-br from-gray-800 to-gray-900">
                  {/* Placeholder - replace with actual images */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">
                      {realization.title}
                    </span>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-white font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {realization.title}
                  </h3>
                  {realization.date && (
                    <p className="text-sm text-muted-foreground">
                      {realization.date}
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

