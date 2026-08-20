'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ShieldCheck, Scale, Users, Award } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const PorQueGIDO: React.FC = () => {
  const caracteristicas = [
    {
      titulo: 'Enfoque multidisciplinar',
      descripcion: '13 áreas de práctica integradas para abordar problemas laborales desde todas sus dimensiones jurídicas.',
      icono: ShieldCheck,
    },
    {
      titulo: 'Litigios complejos',
      descripcion: 'Vasta experiencia en la representación estratégica y defensa activa de casos de alta complejidad procesal.',
      icono: Scale,
    },
    {
      titulo: 'Atención personalizada',
      descripcion: 'Cada cliente y empresa recibe el acompañamiento directo de un equipo legal asignado y especializado.',
      icono: Users,
    },
    {
      titulo: 'Resultados comprobados',
      descripcion: 'Más de 500 casos resueltos favorablemente respaldan nuestro rigor técnico y compromiso ético.',
      icono: Award,
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Nuestra Diferencia</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            ¿Por qué elegir a GIDO Abogados?
          </h2>
          <p className="font-body text-text-secondary text-body">
            Nos distinguimos por nuestra excelencia técnica, ética profesional y la sólida protección de los intereses de nuestros clientes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {caracteristicas.map((item, index) => {
            const Icon = item.icono
            return (
              <motion.div
                key={item.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full space-y-4 border-silver-medium/60 hover:border-blue-primary">
                  <div className="w-12 h-12 bg-blue-pale text-blue-primary rounded-btn flex items-center justify-center">
                    <Icon size={28} />
                  </div>
                  <h3 className="font-heading font-semibold text-h4 text-text-primary">
                    {item.titulo}
                  </h3>
                  <p className="font-body text-sm text-text-secondary">
                    {item.descripcion}
                  </p>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
