'use client'

import { motion } from 'framer-motion'

const references = [
  'Filharmonia Narodowa',
  'Hotel Narvil',
  'Festiwal Warszawa Singera',
  'Kercelak',
  'Alphaville',
  'Diego El Cigala',
  'Dżem',
  'Aga Zaryan',
  'Sylwia Grzeszczak',
]

export function ReferencesSection() {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-white">
          Zaufali nam
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {references.map((ref, index) => (
            <motion.div
              key={ref}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1 }}
              className="flex items-center justify-center p-6 bg-card border border-white/10 rounded-lg hover:border-primary transition-colors"
            >
              <span className="text-muted-foreground text-sm text-center">
                {ref}
              </span>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-muted-foreground mt-8 text-lg">
          ... I WIELE INNYCH
        </p>
      </div>
    </section>
  )
}

