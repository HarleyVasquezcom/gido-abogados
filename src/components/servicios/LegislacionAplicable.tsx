'use client'

import React from 'react'
import { BookOpen } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export interface Norma {
  nombre: string
  detalle: string
}

export interface LegislacionAplicableProps {
  normas: Norma[]
}

export const LegislacionAplicable: React.FC<LegislacionAplicableProps> = ({ normas }) => {
  return (
    <section className="py-16 md:py-24 bg-silver-light/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Sustento Legal</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            Marco Normativo y Legislación Aplicable
          </h2>
          <p className="font-body text-text-secondary text-body">
            Nuestra práctica jurídica se fundamenta en las leyes y jurisprudencia colombianas vigentes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {normas.map((norma) => (
            <Card key={norma.nombre} className="flex items-start space-x-4 border-silver-medium">
              <div className="p-3 bg-blue-pale text-blue-primary rounded-btn shrink-0">
                <BookOpen size={24} />
              </div>
              <div className="space-y-1">
                <h3 className="font-heading font-semibold text-text-primary text-base">
                  {norma.nombre}
                </h3>
                <p className="font-body text-sm text-text-secondary">
                  {norma.detalle}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
