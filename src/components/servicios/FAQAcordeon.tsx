'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'

export interface FAQItem {
  pregunta: string
  respuesta: string
}

export interface FAQAcordeonProps {
  faqs: FAQItem[]
}

export const FAQAcordeon: React.FC<FAQAcordeonProps> = ({ faqs }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-4">
          <Badge variant="default">Resuelve tus Dudas</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            Preguntas Frecuentes
          </h2>
          <p className="font-body text-text-secondary text-body">
            Respuestas claras sobre los aspectos más importantes de tus derechos y deberes laborales.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={faq.pregunta}
                className="border border-silver-medium rounded-card overflow-hidden bg-white shadow-card"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 flex justify-between items-center font-heading font-semibold text-text-primary hover:text-blue-primary transition-colors focus:outline-none"
                >
                  <span className="text-base md:text-lg">{faq.pregunta}</span>
                  <ChevronDown
                    size={20}
                    className={`transform transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-blue-primary' : 'text-text-muted'
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="p-6 pt-0 font-body text-sm text-text-secondary border-t border-silver-light leading-relaxed">
                        {faq.respuesta}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
