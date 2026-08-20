'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'

export const BlogPreview: React.FC = () => {
  const articulos = [
    {
      slug: 'reforma-laboral-colombia-puntos-clave',
      titulo: 'Reforma Laboral en Colombia: Puntos clave para empleadores y trabajadores',
      categoria: 'Actualidad Legal',
      fecha: '15 de Agosto, 2024',
      imagen: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    },
    {
      slug: 'guia-ley-acoso-laboral-1010',
      titulo: 'Cómo actuar ante un caso de Acoso Laboral bajo la Ley 1010',
      categoria: 'Derecho Laboral',
      fecha: '02 de Agosto, 2024',
      imagen: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
    },
    {
      slug: 'indemnizacion-plena-perjuicios-accidente-trabajo',
      titulo: 'Indemnización Plena de Perjuicios por Accidente de Trabajo',
      categoria: 'Jurisprudencia',
      fecha: '20 de Julio, 2024',
      imagen: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80',
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-silver-light/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <Badge variant="default">Blog & Análisis</Badge>
          <h2 className="font-display font-bold text-h2 text-text-primary">
            Recursos Legales Recientes
          </h2>
          <p className="font-body text-text-secondary text-body">
            Mantente informado con nuestros análisis jurídicos sobre novedades legislativas y jurisprudencia laboral en Colombia.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articulos.map((articulo, index) => (
            <motion.div
              key={articulo.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Link href={`/blog/${articulo.slug}`}>
                <Card className="h-full p-0 overflow-hidden flex flex-col justify-between group">
                  <div>
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={articulo.imagen}
                        alt={articulo.titulo}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-xs text-text-muted">
                        <span className="font-heading font-semibold text-blue-primary bg-blue-pale px-2.5 py-0.5 rounded-full">
                          {articulo.categoria}
                        </span>
                        <span className="flex items-center gap-1 font-body">
                          <Calendar size={14} /> {articulo.fecha}
                        </span>
                      </div>
                      <h3 className="font-heading font-semibold text-h4 text-text-primary group-hover:text-blue-primary transition-colors line-clamp-2">
                        {articulo.titulo}
                      </h3>
                    </div>
                  </div>
                  <div className="p-6 pt-0 flex items-center text-sm font-heading font-semibold text-blue-primary group-hover:underline">
                    Leer artículo <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center pt-2">
          <Link href="/blog">
            <span className="inline-flex items-center font-heading font-semibold text-blue-primary hover:text-blue-dark text-base">
              Ver todos los artículos <ArrowRight size={20} className="ml-2" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
