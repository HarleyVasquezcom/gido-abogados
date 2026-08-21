import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { getPostBySlug, getAllPosts } from '@/lib/blog'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)
  if (!post) return {}

  return {
    title: `${post.titulo} | GIDO Abogados`,
    description: post.excerpt,
    alternates: {
      canonical: `https://gidoabogados.vercel.app/blog/${post.slug}`,
    },
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  const allPosts = getAllPosts()
  const relacionados = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.titulo,
    author: {
      '@type': 'Person',
      name: post.autor.nombre,
    },
    publisher: {
      '@type': 'Organization',
      name: 'GIDO Abogados',
    },
    datePublished: post.fecha,
    description: post.excerpt,
    image: post.imagen,
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow pt-28 pb-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Regreso al blog */}
            <Link
              href="/blog"
              className="inline-flex items-center text-sm font-heading font-semibold text-blue-primary hover:underline"
            >
              <ArrowLeft size={16} className="mr-1" /> Volver al Blog
            </Link>

            {/* Encabezado */}
            <div className="space-y-4">
              <Badge variant="default">{post.categoria}</Badge>
              <h1 className="font-display font-extrabold text-h1 text-text-primary tracking-tight leading-tight">
                {post.titulo}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted font-body pt-2 border-y border-silver-light py-3">
                <div className="flex items-center space-x-2">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-blue-primary">
                    <Image src={post.autor.foto} alt={post.autor.nombre} fill className="object-cover" />
                  </div>
                  <span className="font-semibold text-text-primary">{post.autor.nombre}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar size={16} />
                  <span>{post.fecha}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock size={16} />
                  <span>{post.tiempoLectura}</span>
                </div>
              </div>
            </div>

            {/* Disclaimer Legal al Inicio */}
            <DisclaimerLegal>
              Este artículo es de carácter puramente informativo. No constituye asesoría jurídica específica.
            </DisclaimerLegal>

            {/* Imagen Destacada */}
            <div className="relative h-80 md:h-[420px] w-full rounded-card overflow-hidden shadow-card border border-silver-medium">
              <Image src={post.imagen} alt={post.titulo} fill className="object-cover" priority />
            </div>

            {/* Cuerpo del Artículo (Source Serif 4) */}
            <article className="font-legal text-lg text-text-primary leading-relaxed whitespace-pre-line space-y-4 bg-white">
              {post.contenido}
            </article>

            {/* Disclaimer Legal al Final */}
            <DisclaimerLegal className="mt-8">
              Este contenido es informativo y no constituye asesoría jurídica. Cada caso particular requiere la evaluación de un abogado. Para orientación específica, consulta con GIDO Abogados.
            </DisclaimerLegal>

            {/* CTA al Final del Post */}
            <div className="bg-blue-pale/60 p-8 rounded-card border border-blue-primary/30 text-center space-y-4 my-10">
              <h3 className="font-display font-bold text-h3 text-blue-dark">
                ¿Necesitas asesoría sobre este tema?
              </h3>
              <p className="font-body text-sm text-text-secondary max-w-xl mx-auto">
                Nuestro equipo de abogados especialistas en derecho laboral está listo para evaluar tu caso sin costo.
              </p>
              <Link href="/contacto" className="inline-block pt-2">
                <Button variant="primary">Agendar Consulta Gratuita</Button>
              </Link>
            </div>

            {/* Artículos Relacionados */}
            {relacionados.length > 0 && (
              <div className="pt-10 border-t border-silver-medium space-y-6">
                <h3 className="font-display font-bold text-h3 text-text-primary">Artículos Relacionados</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relacionados.map((rel) => (
                    <Link key={rel.slug} href={`/blog/${rel.slug}`}>
                      <div className="bg-white p-4 rounded-card border border-silver-medium hover:border-blue-primary transition-colors space-y-2">
                        <span className="text-xs font-semibold text-blue-primary uppercase">{rel.categoria}</span>
                        <h4 className="font-heading font-semibold text-sm text-text-primary line-clamp-2">{rel.titulo}</h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}
