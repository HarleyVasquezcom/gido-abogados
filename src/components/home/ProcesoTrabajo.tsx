'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'

export const ProcesoTrabajo: React.FC = () => {
  const pasos = [
    {
      numero: '01',
      titulo: 'Consulta inicial',
      descripcion: 'Evaluamos tu caso y antecedentes sin costo inicial para determinar la viabilidad jurídica.',
    },
    {
      numero: '02',
      titulo: 'Análisis jurídico',
      descripcion: 'Identificamos la mejor estrategia defensiva u ofensiva adaptada a las normas vigentes.',
    },
    {
      numero: '03',
      titulo: 'Ejecución',
      descripcion: 'Representación activa en actuaciones administrativas, negociaciones o litigios judiciales.',
    },
    {
      numero: '04',
      titulo: 'Resultado',
      descripcion: 'Búsqueda de la resolución más favorable con seguimiento y asesoría post-fallo.',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-silver-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Metodología Claridad</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            Nuestro Proceso de Trabajo
          </h2>
          <p className="font-body text-text-secondary text-body">
            Un camino estructurado y transparente diseñado para brindarte tranquilidad y efectividad jurídica.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {pasos.map((paso, index) => (
            <motion.div
              key={paso.numero}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white p-6 rounded-card border border-silver-medium shadow-card relative flex flex-col justify-between"
            >
              <div className="space-y-4">
                <span className="font-display font-extrabold text-4xl text-blue-light/40 block">
                  {paso.numero}
                </span>
                <h3 className="font-heading font-semibold text-h4 text-text-primary">
                  {paso.titulo}
                </h3>
                <p className="font-body text-sm text-text-secondary">
                  {paso.descripcion}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
