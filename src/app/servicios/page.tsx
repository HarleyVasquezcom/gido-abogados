import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { CTAFinal } from '@/components/home/CTAFinal'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { servicios } from '@/lib/servicios'
import {
  User,
  Users,
  FileX,
  AlertTriangle,
  Shield,
  FileText,
  Building2,
  Gavel,
  HeartPulse,
  Landmark,
  Zap,
  Plane,
  Search,
  ArrowRight,
} from 'lucide-react'

export const metadata = {
  title: 'Nuestros Servicios Jurídicos | 13 Áreas de Práctica | GIDO Abogados',
  description: 'Conoce nuestras 13 áreas de práctica en derecho laboral, penal laboral, pensiones, tutelas, migratorio y consultoría HR en Colombia. GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios',
  },
}

const iconMap: Record<string, React.ElementType> = {
  User,
  Users,
  FileX,
  AlertTriangle,
  Shield,
  FileText,
  Building2,
  Gavel,
  HeartPulse,
  Landmark,
  Zap,
  Plane,
  Search,
}

export default function ServiciosIndexPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Servicios Jurídicos GIDO Abogados',
    itemListElement: servicios.map((s, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: s.titulo,
      url: `https://gidoabogados.vercel.app${s.ruta}`,
    })),
  }

  const generales = servicios.filter((s) => !s.esEspecializado)
  const especializados = servicios.filter((s) => s.esEspecializado)

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          {/* Hero */}
          <section className="bg-gradient-to-br from-blue-dark via-blue-primary to-blue-medium text-white pt-32 pb-16 text-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              <Badge variant="default" className="bg-white/10 text-white backdrop-blur-sm border border-white/20">
                Cobertura Legal Integral
              </Badge>
              <h1 className="font-display font-extrabold text-h1 md:text-hero text-white tracking-tight">
                13 Áreas de Práctica Especializada
              </h1>
              <p className="font-body text-body-lg text-blue-pale/90 max-w-2xl mx-auto">
                Brindamos representación y asesoría estratégica en todas las ramas del derecho laboral y áreas conexas en Colombia.
              </p>
            </div>
          </section>

          {/* Servicios Generales */}
          <section className="py-16 md:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="space-y-2">
                <Badge variant="default">Áreas Principales</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Derecho Laboral y Seguridad Social
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {generales.map((servicio) => {
                  const Icon = iconMap[servicio.icono] || User
                  return (
                    <Link key={servicio.slug} href={servicio.ruta}>
                      <Card className="h-full flex flex-col justify-between group hover:border-blue-primary transition-colors bg-white">
                        <div className="space-y-4">
                          <div className="p-3 bg-blue-pale text-blue-primary rounded-btn w-fit group-hover:bg-blue-primary group-hover:text-white transition-colors">
                            <Icon size={24} />
                          </div>
                          <h3 className="font-heading font-bold text-h4 text-text-primary group-hover:text-blue-primary transition-colors">
                            {servicio.titulo}
                          </h3>
                          <p className="font-body text-sm text-text-secondary line-clamp-3">
                            {servicio.descripcionCorta}
                          </p>
                        </div>
                        <div className="pt-6 flex items-center text-sm font-heading font-semibold text-blue-primary group-hover:underline">
                          Ver servicio <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Servicios Especializados */}
          <section className="py-16 md:py-20 bg-silver-light/40 border-t border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="space-y-2">
                <Badge variant="nuevo">⭐ Especialidades de Alta Complejidad</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Áreas Especializadas y Litigio Complejo
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {especializados.map((servicio) => {
                  const Icon = iconMap[servicio.icono] || User
                  return (
                    <Link key={servicio.slug} href={servicio.ruta}>
                      <Card className="h-full flex flex-col justify-between group border-blue-primary/30 hover:border-blue-primary transition-colors bg-white">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="p-3 bg-blue-pale text-blue-primary rounded-btn group-hover:bg-blue-primary group-hover:text-white transition-colors">
                              <Icon size={24} />
                            </div>
                            <Badge variant="default" className="text-xs bg-blue-light/10 text-blue-dark">
                              Especializado
                            </Badge>
                          </div>
                          <h3 className="font-heading font-bold text-h4 text-text-primary group-hover:text-blue-primary transition-colors">
                            {servicio.titulo}
                          </h3>
                          <p className="font-body text-sm text-text-secondary line-clamp-3">
                            {servicio.descripcionCorta}
                          </p>
                        </div>
                        <div className="pt-6 flex items-center text-sm font-heading font-semibold text-blue-primary group-hover:underline">
                          Ver servicio especializado <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Card>
                    </Link>
                  )
                })}
              </div>
            </div>
          </section>

          <CTAFinal />
        </main>
        <Footer />
      </div>
    </>
  )
}
