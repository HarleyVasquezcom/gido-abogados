'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { ShieldAlert, FileText, Scale, UserCheck, Clock, FileSpreadsheet } from 'lucide-react'

export interface Caso {
  titulo: string
  descripcion: string
}

export interface CasosGridProps {
  tituloSection?: string
  subtituloSection?: string
  casos: Caso[]
}

const iconList = [ShieldAlert, FileSpreadsheet, FileText, UserCheck, Clock, Scale]

export const CasosGrid: React.FC<CasosGridProps> = ({
  tituloSection = 'Casos que Manejamos',
  subtituloSection = 'Asesoramos y representamos a trabajadores y empleadores en las situaciones más frecuentes del trabajo individual.',
  casos,
}) => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Cobertura Legal</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            {tituloSection}
          </h2>
          <p className="font-body text-text-secondary text-body">
            {subtituloSection}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {casos.map((caso, index) => {
            const Icon = iconList[index % iconList.length]
            return (
              <motion.div
                key={caso.titulo}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Card className="h-full space-y-4 hover:border-blue-primary transition-colors">
                  <div className="w-12 h-12 bg-blue-pale text-blue-primary rounded-btn flex items-center justify-center">
                    <Icon size={26} />
                  </div>
                  <h3 className="font-heading font-semibold text-h4 text-text-primary">
                    {caso.titulo}
                  </h3>
                  <p className="font-body text-sm text-text-secondary">
                    {caso.descripcion}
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
