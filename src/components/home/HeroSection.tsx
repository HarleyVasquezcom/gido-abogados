'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'

export const HeroSection: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-dark via-blue-primary to-blue-medium text-white pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Overlay Background Pattern / Image */}
      <div className="absolute inset-0 opacity-15 mix-blend-overlay">
        <Image
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=80"
          alt="Corporate law office blue professional Colombia"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            className="lg:col-span-7 space-y-6"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="default" className="bg-white/10 text-white backdrop-blur-sm border border-white/20">
              13 áreas de práctica especializadas
            </Badge>

            <h1 className="font-display font-extrabold text-hero text-white tracking-tight leading-tight">
              Protegemos tus Derechos. Defendemos tu Futuro.
            </h1>

            <p className="font-body text-body-lg text-blue-pale/90 max-w-2xl">
              Abogados especializados en derecho laboral y áreas afines en Colombia. Brindamos representación jurídica estratégica con enfoque preventivo y litigio de alta complejidad.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/contacto">
                <Button variant="primary" className="bg-white text-blue-dark hover:bg-silver-light border-0 text-base py-3.5 px-8 w-full sm:w-auto">
                  Consulta Gratuita
                </Button>
              </Link>
              <Link href="/servicios">
                <Button variant="secondary" className="border-white text-white hover:bg-white/10 text-base py-3.5 px-8 w-full sm:w-auto">
                  Nuestros Servicios
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-5 relative hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative mx-auto w-full max-w-md h-[420px] rounded-card overflow-hidden shadow-card-hover border-2 border-white/20">
              <Image
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80"
                alt="GIDO Abogados - Firma legal en Colombia"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-dark/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-btn border border-white/50 text-text-primary">
                <p className="font-heading font-bold text-sm text-blue-dark">GIDO Abogados</p>
                <p className="font-body text-xs text-text-secondary">Rigor jurídico y resultados comprobados en Colombia</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
