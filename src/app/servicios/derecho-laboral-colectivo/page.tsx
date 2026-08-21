import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { ServicioHero } from '@/components/servicios/ServicioHero'
import { CasosGrid } from '@/components/servicios/CasosGrid'
import { ProcesoServicio } from '@/components/servicios/ProcesoServicio'
import { FAQAcordeon } from '@/components/servicios/FAQAcordeon'
import { LegislacionAplicable } from '@/components/servicios/LegislacionAplicable'
import { CTAFinal } from '@/components/home/CTAFinal'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'

export const metadata = {
  title: 'Abogado Derecho Laboral Colectivo Colombia | GIDO Abogados',
  description: 'Expertos en negociación colectiva, fuero sindical, huelgas y convenciones colectivas en Colombia. Asesoría para empresas y sindicatos — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/derecho-laboral-colectivo',
  },
}

export default function DerechoLaboralColectivoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Derecho Laboral Colectivo',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría en negociación colectiva, sindicatos, fuero sindical y huelgas en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Negociación Colectiva',
      descripcion: 'Acompañamiento integral en pliegos de peticiones, arreglo directo y mesas de concertación.',
    },
    {
      titulo: 'Convenciones Colectivas',
      descripcion: 'Redacción, negociación, revisión de cláusulas y querellas por incumplimiento de convenciones.',
    },
    {
      titulo: 'Fuero Sindical',
      descripcion: 'Defensa de dirigentes sindicales y trámites judiciales de permiso para despedir o levantar el fuero.',
    },
    {
      titulo: 'Huelga Legal',
      descripcion: 'Asesoría en la declaración, procedimientos de votación, legalidad de la suspensión de actividades y tribunal de arbitramento.',
    },
    {
      titulo: 'Conflictos Colectivos',
      descripcion: 'Mediación, arbitraje e intervención técnica en Tribunales de Arbitramento.',
    },
    {
      titulo: 'Pactos Colectivos',
      descripcion: 'Asesoría jurídica en la suscripción y límites constitucionales de pactos colectivos con trabajadores no sindicalizados.',
    },
  ]

  const pasos = [
    {
      numero: '01',
      titulo: 'Diagnóstico Colectivo',
      descripcion: 'Análisis detallado de la organización sindical, antecedentes y pliego de peticiones.',
    },
    {
      numero: '02',
      titulo: 'Estrategia de Negociación',
      descripcion: 'Definición de posturas jurídicas, económicas y límites de la concertación.',
    },
    {
      numero: '03',
      titulo: 'Mesa de Negociación',
      descripcion: 'Acompañamiento presencial y técnico en cada sesión de arreglo directo.',
    },
    {
      numero: '04',
      titulo: 'Acuerdo y Registro',
      descripcion: 'Suscripción de la convención o pacto, depósito ante MINTRABAJO y seguimiento.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Cuántos trabajadores se necesitan para crear un sindicato en Colombia?',
      respuesta: 'En Colombia se requiere un número mínimo de 25 trabajadores para la constitución y subsistencia de cualquier sindicato de empresa o de gremio.',
    },
    {
      pregunta: '¿Qué diferencia hay entre convención y pacto colectivo?',
      respuesta: 'La convención colectiva se celebra entre el empleador y uno o varios sindicatos; el pacto colectivo se acuerda entre el empleador y trabajadores no sindicalizados.',
    },
    {
      pregunta: '¿Cuándo es legal una huelga en Colombia?',
      respuesta: 'Una huelga es legal si es aprobada en votación secreta por la mayoría de los trabajadores, se notifica previamente y no recae sobre servicios públicos esenciales.',
    },
    {
      pregunta: '¿Qué protección da el fuero sindical?',
      respuesta: 'Impide que el trabajador aforado sea despedido, trasladado o desmejorado en sus condiciones de trabajo sin justa causa previamente calificada por un juez laboral.',
    },
    {
      pregunta: '¿Puede el empleador despedir a un directivo sindical?',
      respuesta: 'Solo puede hacerlo si obtiene autorización previa del Juez del Trabajo mediante un proceso especial de levantamiento de fuero sindical con justa causa.',
    },
  ]

  const normas = [
    {
      nombre: 'CST Artículos 353 a 466',
      detalle: 'Regulación del derecho de asociación sindical, conflictos colectivos y huelga.',
    },
    {
      nombre: 'Ley 584 de 2000',
      detalle: 'Derogación y modificación de normas restrictivas de la libertad sindical.',
    },
    {
      nombre: 'Convenios OIT 87 y 98',
      detalle: 'Convenios internacionales sobre libertad sindical, protección del derecho de sindicación y negociación colectiva.',
    },
    {
      nombre: 'Decreto 089 de 2014',
      detalle: 'Reglamentación de la negociación colectiva de los empleados públicos en Colombia.',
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
          {/* Hero */}
          <ServicioHero
            titulo="Derecho Laboral Colectivo: Negociación, Sindicatos y Conflictos Colectivos"
            subtitulo="Asesoría experta en negociación colectiva, fueros sindicales y resolución de conflictos laborales colectivos"
            breadcrumbActual="Derecho Laboral Colectivo"
          />

          {/* Explicación: ¿Qué es? */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h2 className="font-display font-bold text-h2 text-text-primary">
                ¿Qué es el Derecho Laboral Colectivo?
              </h2>
              <div className="space-y-4 font-body text-text-secondary text-body leading-relaxed">
                <p>
                  El Derecho Laboral Colectivo regula las relaciones entre grupos organizados de trabajadores (sindicatos) y uno o varios empleadores. Su fundamento radica en la libertad de asociación, el derecho a la negociación colectiva y el derecho a la huelga constitucionalmente protegidos.
                </p>
                <p>
                  Nuestra firma asesora tanto a organizaciones sindicales como a empresas en el manejo armónico de sus relaciones colectivas, previniendo litigios desgastantes y facilitando acuerdos que promuevan la estabilidad laboral y la productividad empresarial.
                </p>
              </div>
            </div>
          </section>

          {/* Casos que manejamos */}
          <CasosGrid casos={casos} />

          {/* Proceso */}
          <ProcesoServicio pasos={pasos} />

          {/* FAQ */}
          <FAQAcordeon faqs={faqs} />

          {/* Legislación */}
          <LegislacionAplicable normas={normas} />

          {/* CTA Final */}
          <CTAFinal />

          {/* Disclaimer Legal */}
          <section className="py-8 bg-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DisclaimerLegal>
                Este contenido es informativo y no constituye asesoría jurídica. Para orientación específica sobre tu caso, consulta con uno de nuestros abogados.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
