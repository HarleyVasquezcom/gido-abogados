import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { getAllPosts } from '@/lib/blog'
import { Calendar, Clock, ArrowRight } from 'lucide-react'

export const metadata = {
  title: 'Blog Legal | Recursos y Noticias Laborales | GIDO Abogados',
  description: 'Artículos, guías y novedades sobre derecho laboral colombiano. Escritos por abogados expertos de GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/blog',
  },
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Blog */}
        <section className="bg-gradient-to-br from-blue-dark via-blue-primary to-blue-medium text-white pt-32 pb-16 text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <Badge variant="default" className="bg-white/10 text-white backdrop-blur-sm border border-white/20">
              Análisis y Jurisprudencia
            </Badge>
            <h1 className="font-display font-extrabold text-h1 md:text-hero text-white tracking-tight">
              Blog: Recursos Legales y Noticias Laborales
            </h1>
            <p className="font-body text-body-lg text-blue-pale/90 max-w-2xl mx-auto">
              Artículos, guías y análisis de derecho laboral colombiano escritos por nuestros abogados especialistas.
            </p>
          </div>
        </section>

        {/* Grid de Artículos */}
        <section className="py-16 md:py-24 bg-silver-light/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Link key={post.slug} href={`/blog/${post.slug}`}>
                  <Card className="h-full p-0 overflow-hidden flex flex-col justify-between group hover:border-blue-primary transition-colors bg-white">
                    <div>
                      <div className="relative h-48 w-full overflow-hidden">
                        <Image
                          src={post.imagen}
                          alt={post.titulo}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between text-xs text-text-muted">
                          <span className="font-heading font-semibold text-blue-primary bg-blue-pale px-2.5 py-0.5 rounded-full">
                            {post.categoria}
                          </span>
                          <span className="flex items-center gap-1 font-body">
                            <Clock size={14} /> {post.tiempoLectura}
                          </span>
                        </div>
                        <h2 className="font-heading font-bold text-h4 text-text-primary group-hover:text-blue-primary transition-colors line-clamp-2">
                          {post.titulo}
                        </h2>
                        <p className="font-body text-sm text-text-secondary line-clamp-3">
                          {post.excerpt}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 flex items-center justify-between text-xs text-text-muted border-t border-silver-light/60 mt-4">
                      <span className="flex items-center gap-1">
                        <Calendar size={14} /> {post.fecha}
                      </span>
                      <span className="font-heading font-semibold text-blue-primary flex items-center group-hover:underline">
                        Leer más <ArrowRight size={14} className="ml-1" />
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
