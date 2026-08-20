'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  User,
  Gavel,
  HeartPulse,
  Zap,
  Plane,
  Search,
  ArrowRight
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const ServiciosDestacados: React.FC = () => {
  const serviciosDestacados = [
    {
      slug: 'derecho-laboral-individual',
      titulo: 'Derecho Laboral Individual',
      descripcionCorta: 'Defensa de trabajadores y empleadores en conflictos individuales y contratos de trabajo.',
      icono: User,
      esEspecializado: false,
    },
    {
      slug: 'derecho-penal-laboral',
      titulo: 'Derecho Penal Laboral',
      descripcionCorta: 'Defensa estratégica en conductas laborales con posibles consecuencias penales.',
      icono: Gavel,
      esEspecializado: true,
    },
    {
      slug: 'responsabilidad-civil-empleador',
      titulo: 'Responsabilidad Civil del Empleador',
      descripcionCorta: 'Indemnizaciones plenas de perjuicios por accidentes y enfermedades de origen laboral.',
      icono: HeartPulse,
      esEspecializado: true,
    },
    {
      slug: 'tutelas-derechos-fundamentales-laborales',
      titulo: 'Tutelas por Derechos Fundamentales',
      descripcionCorta: 'Protección constitucional inmediata de derechos laborales vulnerados o amenazados.',
      icono: Zap,
      esEspecializado: true,
    },
    {
      slug: 'derecho-migratorio-laboral',
      titulo: 'Derecho Migratorio Laboral',
      descripcionCorta: 'Gestión integral de visas, permisos de trabajo y regulación de trabajadores extranjeros.',
      icono: Plane,
      esEspecializado: true,
    },
    {
      slug: 'inspeccion-trabajo-y-sanciones',
      titulo: 'Inspección del Trabajo y Sanciones',
      descripcionCorta: 'Representación jurídica ante MINTRABAJO y recursos contra procedimientos sancionatorios.',
      icono: Search,
      esEspecializado: true,
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-silver-light/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Nuestras Especialidades</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            Áreas de Práctica Destacadas
          </h2>
          <p className="font-body text-text-secondary text-body">
            Ofrecemos cobertura legal integral en derecho laboral y sus especialidades de alta complejidad en Colombia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {serviciosDestacados.map((servicio, index) => {
            const IconComponent = servicio.icono
            return (
              <motion.div
                key={servicio.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link href={`/servicios/${servicio.slug}`}>
                  <Card className="h-full flex flex-col justify-between group hover:border-blue-light">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="p-3 bg-blue-pale text-blue-primary rounded-btn group-hover:bg-blue-primary group-hover:text-white transition-colors">
                          <IconComponent size={24} />
                        </div>
                        {servicio.esEspecializado && (
                          <Badge variant="default" className="text-xs bg-blue-light/10 text-blue-dark">
                            Especializado
                          </Badge>
                        )}
                      </div>
                      <h3 className="font-heading font-semibold text-h4 text-text-primary group-hover:text-blue-primary transition-colors">
                        {servicio.titulo}
                      </h3>
                      <p className="font-body text-sm text-text-secondary line-clamp-2">
                        {servicio.descripcionCorta}
                      </p>
                    </div>
                    <div className="pt-6 flex items-center text-sm font-heading font-medium text-blue-primary group-hover:underline">
                      Saber más <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>

        <div className="text-center pt-4">
          <Link href="/servicios">
            <span className="inline-flex items-center font-heading font-semibold text-blue-primary hover:text-blue-dark text-base">
              Ver todos los servicios (13) <ArrowRight size={20} className="ml-2" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
