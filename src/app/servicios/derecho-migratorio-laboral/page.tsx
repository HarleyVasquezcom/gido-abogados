import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { ServicioHero } from '@/components/servicios/ServicioHero'
import { CasosGrid } from '@/components/servicios/CasosGrid'
import { FAQAcordeon } from '@/components/servicios/FAQAcordeon'
import { LegislacionAplicable } from '@/components/servicios/LegislacionAplicable'
import { CTAFinal } from '@/components/home/CTAFinal'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Plane } from 'lucide-react'

export const metadata = {
  title: 'Abogado Migratorio Laboral Colombia | Visa Trabajo Extranjeros | GIDO Abogados',
  description: 'Asesoría en visas laborales, PPT venezolanos y derechos de trabajadores extranjeros en Colombia. También colombianos en el exterior — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/derecho-migratorio-laboral',
  },
}

export default function DerechoMigratorioLaboralPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Derecho Migratorio Laboral',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría en visas laborales, permisos de trabajo y derechos de trabajadores migrantes en Colombia',
    areaServed: 'CO',
  }

  const tiposVisa = [
    {
      titulo: 'Visa M (Migrante - Trabajador)',
      descripcion: 'Para extranjeros contratados por empresas en Colombia. Requiere patrocinio y contrato ajustado a la ley.',
    },
    {
      titulo: 'Visa R (Residente)',
      descripcion: 'Para extranjeros que han acumulado 5 años continuos de titularidad en Visa M de trabajador.',
    },
    {
      titulo: 'PPT / ETPV (Venezolanos)',
      descripcion: 'Permiso por Protección Temporal. Otorga pleno acceso al mercado laboral formal y seguridad social en Colombia.',
    },
    {
      titulo: 'Visa V (Prestación de Servicios)',
      descripcion: 'Para asistencia técnica, servicios profesionales temporales o transferencias intrafirma de corta duración.',
    },
    {
      titulo: 'Colombianos en el Exterior',
      descripcion: 'Reconocimiento de cotizaciones a pensión, contratos de ex patriados y defensa de derechos laborales transfronterizos.',
    },
  ]

  const casos = [
    {
      titulo: 'Trámite y Patrocinio de Visa',
      descripcion: 'Gestión ante Cancillería y verificación de requisitos exigidos a la empresa patrocinadora.',
    },
    {
      titulo: 'Proporcionalidad de Personal',
      descripcion: 'Asesoría a empresas sobre límites del 10% de extranjeros en nómina general o 20% en personal técnico (CST Art. 74).',
    },
    {
      titulo: 'Convalidación de Títulos',
      descripcion: 'Acompañamiento en homologación de títulos profesionales ante el Ministerio de Educación Nacional.',
    },
    {
      titulo: 'Derechos Laborales de Migrantes',
      descripcion: 'Demandas y reclamos por salarios, prestaciones y despidos injustos independientemente del estatus migratorio.',
    },
    {
      titulo: 'Defensa ante Migración Colombia',
      descripcion: 'Representación en procesos sancionatorios administrativos por contratación irrecular o falta de reporte SIRE.',
    },
    {
      titulo: 'Contratos Expatriados',
      descripcion: 'Estructuración de paquetes de compensación, bonos de reubicación y cláusulas de ley aplicable.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Un trabajador venezolano con PPT tiene los mismos derechos laborales que un colombiano?',
      respuesta: 'Sí. El Permiso por Protección Temporal (PPT) autoriza formalmente a trabajar en Colombia en igualdad de condiciones de salario, prestaciones y seguridad social.',
    },
    {
      pregunta: '¿Puede un empleador pagarle menos a un extranjero por no tener visa definitiva?',
      respuesta: 'No. El Artículo 3º del CST establece la igualdad de derechos entre nacionales y extranjeros. La discriminación salarial es ilegal.',
    },
    {
      pregunta: '¿Qué es el reporte SIRE y por qué es obligatorio para las empresas?',
      respuesta: 'Es el Sistema de Información de Registro de Extranjeros de Migración Colombia. Todo empleador debe vincular y desvincular al trabajador extranjero en la plataforma dentro de los 15 días calendarios siguientes.',
    },
    {
      pregunta: '¿Qué pasa si se vence la visa de un trabajador extranjero?',
      respuesta: 'El empleador no puede mantener laborando a un extranjero en situación irregular bajo pena de multas de hasta 15 SMMLV por parte de Migración Colombia.',
    },
  ]

  const normas = [
    {
      nombre: 'CST Artículo 3 y 74',
      detalle: 'Principio de igualdad de derechos y proporcionalidad de empleados nacionales y extranjeros.',
    },
    {
      nombre: 'Decreto 1067 de 2015',
      detalle: 'Decreto Único Reglamentario del Sector Relaciones Exteriores y régimen migratorio.',
    },
    {
      nombre: 'Resolución 5477 de 2022 (Cancillería)',
      detalle: 'Reglamentación vigente sobre categorías, requisitos y otorgamiento de visas en Colombia.',
    },
    {
      nombre: 'Resolución 971 de 2021',
      detalle: 'Implementa el Estatuto Temporal de Protección para Migrantes Venezolanos (ETPV y PPT).',
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          <ServicioHero
            titulo="Derecho Migratorio Laboral: Trabajo Legal sin Fronteras"
            subtitulo="Asesoría en visas de trabajo, permisos de contratación, regulación de extranjeros y protección de derechos de migrantes en Colombia"
            breadcrumbActual="Derecho Migratorio Laboral"
          />

          {/* Specialised Banner */}
          <section className="py-6 bg-blue-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center space-x-3 text-sm font-heading font-bold">
              <Plane size={22} className="text-status-warning" />
              <span>Servicio Especializado en Régimen Migratorio y Movilidad Internacional</span>
            </div>
          </section>

          {/* Tipos de Visa y Permisos */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Categorías Migratorias</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Tipos de Visa y Permisos Laborales
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {tiposVisa.map((item, index) => (
                  <Card key={index} className="space-y-3 bg-silver-light/40 border-silver-medium">
                    <h3 className="font-heading font-bold text-base text-blue-dark">{item.titulo}</h3>
                    <p className="font-body text-xs text-text-secondary leading-relaxed">{item.descripcion}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <CasosGrid casos={casos} />
          <FAQAcordeon faqs={faqs} />
          <LegislacionAplicable normas={normas} />
          <CTAFinal />

          <section className="py-8 bg-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DisclaimerLegal>
                Este contenido es informativo y no constituye asesoría jurídica. La normativa migratoria y de visas cambia con frecuencia por disposición de la Cancillería.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
