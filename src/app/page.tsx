import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { HeroSection } from '@/components/home/HeroSection'
import { StatsBar } from '@/components/home/StatsBar'
import { ServiciosDestacados } from '@/components/home/ServiciosDestacados'
import { PorQueGIDO } from '@/components/home/PorQueGIDO'
import { ProcesoTrabajo } from '@/components/home/ProcesoTrabajo'
import { TestimoniosCarrusel } from '@/components/home/TestimoniosCarrusel'
import { BlogPreview } from '@/components/home/BlogPreview'
import { CTAFinal } from '@/components/home/CTAFinal'
import { Footer } from '@/components/layout/Footer'

export const metadata = {
  title: 'GIDO Abogados | Derecho Laboral y Especialidades Jurídicas en Colombia',
  description: 'GIDO Abogados — expertos en derecho laboral, penal laboral, tutelas, migratorio y 13 áreas más. Consulta gratuita. Colombia.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/',
  },
}

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'GIDO Abogados',
    url: 'https://gidoabogados.vercel.app',
    description: 'Firma de abogados especializada en derecho laboral y 13 áreas de práctica en Colombia',
    areaServed: 'CO',
    serviceType: 'Legal Services',
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          <HeroSection />
          <StatsBar />
          <ServiciosDestacados />
          <PorQueGIDO />
          <ProcesoTrabajo />
          <TestimoniosCarrusel />
          <BlogPreview />
          <CTAFinal />
        </main>
        <Footer />
      </div>
    </>
  )
}
