'use client'

import React from 'react'
import { motion } from 'framer-motion'

export const StatsBar: React.FC = () => {
  const stats = [
    { label: 'Casos resueltos', value: '500+' },
    { label: 'Años de experiencia', value: '15+' },
    { label: 'Áreas de práctica', value: '13' },
    { label: 'Clientes satisfechos', value: '98%' },
  ]

  return (
    <section className="bg-blue-primary text-white py-10 border-y border-blue-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="space-y-1"
            >
              <div className="font-display font-extrabold text-3xl md:text-4xl text-white">
                {stat.value}
              </div>
              <div className="font-heading text-xs md:text-sm font-medium text-blue-pale/90">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
