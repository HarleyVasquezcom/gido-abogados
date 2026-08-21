'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export interface ServicioHeroProps {
  titulo: string
  subtitulo: string
  imagenUrl?: string
  imagenAlt?: string
  breadcrumbActual: string
}

export const ServicioHero: React.FC<ServicioHeroProps> = ({
  titulo,
  subtitulo,
  imagenUrl = 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=2000&q=80',
  imagenAlt = 'Consultoría de abogado laboral en Colombia',
  breadcrumbActual,
}) => {
  return (
    <section className="relative bg-gradient-to-br from-blue-dark via-blue-primary to-blue-medium text-white pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
      <div className="absolute inset-0 opacity-15 mix-blend-overlay">
        <Image
          src={imagenUrl}
          alt={imagenAlt}
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-xs md:text-sm text-blue-pale/80 font-body">
          <Link href="/" className="hover:text-white transition-colors">
            Inicio
          </Link>
          <ChevronRight size={14} />
          <Link href="/servicios" className="hover:text-white transition-colors">
            Servicios
          </Link>
          <ChevronRight size={14} />
          <span className="text-white font-medium">{breadcrumbActual}</span>
        </nav>

        <motion.div
          className="max-w-3xl space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="font-display font-extrabold text-h1 md:text-hero text-white tracking-tight leading-tight">
            {titulo}
          </h1>

          <p className="font-body text-body-lg text-blue-pale/90 leading-relaxed">
            {subtitulo}
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <Link href="/contacto">
              <Button variant="primary" className="bg-white text-blue-dark hover:bg-silver-light text-base py-3.5 px-8 w-full sm:w-auto">
                Consulta tu Caso
              </Button>
            </Link>
            <Link href="/servicios">
              <Button variant="ghost" className="text-white hover:text-blue-pale text-base py-3.5 px-6">
                ← Volver a Servicios
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
