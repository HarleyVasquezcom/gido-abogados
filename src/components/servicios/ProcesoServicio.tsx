'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'

export interface PasoProceso {
  numero: string
  titulo: string
  descripcion: string
}

export interface ProcesoServicioProps {
  pasos: PasoProceso[]
}

export const ProcesoServicio: React.FC<ProcesoServicioProps> = ({ pasos }) => {
  return (
    <section className="py-16 md:py-24 bg-silver-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Estrategia Paso a Paso</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            Nuestro Proceso de Atención
          </h2>
          <p className="font-body text-text-secondary text-body">
            Garantizamos rigor técnico y acompañamiento constante desde la consulta inicial hasta la solución efectiva.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {pasos.map((paso, index) => (
            <motion.div
              key={paso.numero}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white p-6 rounded-card border border-silver-medium shadow-card space-y-3"
            >
              <span className="font-display font-extrabold text-3xl text-blue-light/50 block">
                {paso.numero}
              </span>
              <h3 className="font-heading font-semibold text-base text-text-primary">
                {paso.titulo}
              </h3>
              <p className="font-body text-xs text-text-secondary leading-relaxed">
                {paso.descripcion}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
