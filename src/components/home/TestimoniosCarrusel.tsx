'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const TestimoniosCarrusel: React.FC = () => {
  const testimonios = [
    {
      id: 1,
      nombre: 'Carlos Mendoza',
      cargo: 'Caso de Despido e Indemnización',
      foto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      texto: 'GIDO Abogados logró una liquidación justa y la indemnización que la empresa se negaba a pagar. Su atención y conocimientos en derecho laboral son excepcionales.',
      estrellas: 5,
    },
    {
      id: 2,
      nombre: 'María Fernanda Gómez',
      cargo: 'Directora de Gestión Humana',
      foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      texto: 'Como empresa, confiamos nuestra consultoría preventiva a GIDO Abogados. Nos han ahorrado litigios costosos mediante una excelente reestructuración de contratos.',
      estrellas: 5,
    },
    {
      id: 3,
      nombre: 'Alejandro Restrepo',
      cargo: 'Acción de Tutela Laboral',
      foto: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      texto: 'Gracias a una tutela interpuesta oportunamente por el equipo de GIDO, logré el reintegro laboral debido a mi condición de fuero de salud. Eternamente agradecido.',
      estrellas: 5,
    },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonios.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonios.length - 1 ? 0 : prev + 1))
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Testimonios</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            Lo que dicen nuestros clientes
          </h2>
          <p className="font-body text-text-secondary text-body">
            La confianza de nuestros representados es nuestro mayor logro y nuestra mejor carta de presentación.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={testimonios[currentIndex].id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-8 md:p-10 text-center space-y-6 border-silver-medium shadow-card-hover">
                <div className="flex justify-center space-x-1 text-status-warning">
                  {[...Array(testimonios[currentIndex].estrellas)].map((_, i) => (
                    <Star key={i} size={20} fill="currentColor" />
                  ))}
                </div>

                <p className="font-body italic text-body-lg text-text-primary leading-relaxed">
                  &ldquo;{testimonios[currentIndex].texto}&rdquo;
                </p>

                <div className="flex flex-col items-center space-y-2 pt-2">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-blue-primary">
                    <Image
                      src={testimonios[currentIndex].foto}
                      alt={testimonios[currentIndex].nombre}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <h3 className="font-heading font-semibold text-text-primary text-base">
                    {testimonios[currentIndex].nombre}
                  </h3>
                  <p className="font-body text-xs text-text-muted">
                    {testimonios[currentIndex].cargo}
                  </p>
                </div>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center items-center space-x-4 pt-6">
            <button
              onClick={handlePrev}
              className="p-3 bg-silver-light hover:bg-blue-pale text-blue-primary rounded-full transition-colors focus:outline-none"
              aria-label="Anterior testimonio"
            >
              <ChevronLeft size={24} />
            </button>
            <div className="flex space-x-2">
              {testimonios.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-blue-primary w-6' : 'bg-silver-dark'
                  }`}
                  aria-label={`Ir al testimonio ${idx + 1}`}
                />
              ))}
            </div>
            <button
              onClick={handleNext}
              className="p-3 bg-silver-light hover:bg-blue-pale text-blue-primary rounded-full transition-colors focus:outline-none"
              aria-label="Siguiente testimonio"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
