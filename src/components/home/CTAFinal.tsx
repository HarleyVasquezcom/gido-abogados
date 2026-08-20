'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'

export const CTAFinal: React.FC = () => {
  return (
    <section className="bg-blue-dark text-white py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto space-y-6"
        >
          <h2 className="font-display font-extrabold text-h1 text-white tracking-tight">
            ¿Enfrentas un problema legal? Hablemos hoy.
          </h2>
          <p className="font-body text-body-lg text-blue-pale/90">
            Obtén una evaluación jurídica inicial sin costo y conoce tus mejores opciones de defensa con nuestros especialistas.
          </p>
          <div className="pt-4">
            <Link href="/contacto">
              <Button variant="primary" className="bg-white text-blue-dark hover:bg-silver-light text-base font-bold py-4 px-10 shadow-lg">
                Agenda tu Consulta Gratuita
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
