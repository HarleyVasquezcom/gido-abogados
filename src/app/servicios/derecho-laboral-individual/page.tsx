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
  title: 'Abogado Laboral Individual en Colombia | GIDO Abogados',
  description: 'Defensa de trabajadores y empleadores en conflictos laborales individuales. Despidos, acreencias, contratos. Consulta gratuita — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/derecho-laboral-individual',
  },
}

export default function DerechoLaboralIndividualPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Derecho Laboral Individual',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría y representación en conflictos de trabajo individuales en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Despidos Injustificados',
      descripcion: 'Reclamación de indemnizaciones por terminación unilateral sin justa causa y procesos de reintegro laboral.',
    },
    {
      titulo: 'Acreencias Laborales',
      descripcion: 'Cobro de salarios adeudados, prestaciones sociales, horas extras, recargos nocturnos, dominicales y festivos.',
    },
    {
      titulo: 'Contratos de Trabajo',
      descripcion: 'Redacción, revisión, impugnación de cláusulas abusivas, nulidades y modificaciones contractuales.',
    },
    {
      titulo: 'Fuero de Estabilidad',
      descripcion: 'Protección para trabajadoras gestantes/lactantes, fuero de salud y retropensionados.',
    },
    {
      titulo: 'Periodo de Prueba',
      descripcion: 'Impugnación de terminaciones ilegales amparadas en periodos de prueba desproporcionados.',
    },
    {
      titulo: 'Derechos del Empleador',
      descripcion: 'Elaboración de reglamentos de trabajo, procesos disciplinarios y ejercicio del poder de subordinación.',
    },
  ]

  const pasos = [
    {
      numero: '01',
      titulo: 'Evaluación Gratuita',
      descripcion: 'Revisamos minuciosamente los hechos, contrato y documentos justificativos.',
    },
    {
      numero: '02',
      titulo: 'Concepto Jurídico',
      descripcion: 'Determinamos con claridad la viabilidad y cuantía de la reclamación.',
    },
    {
      numero: '03',
      titulo: 'Estrategia',
      descripcion: 'Elegimos entre conciliación prejudicial, querella o acción judicial laboral.',
    },
    {
      numero: '04',
      titulo: 'Representación',
      descripcion: 'Actuación directa ante jueces laborales y el Ministerio del Trabajo.',
    },
    {
      numero: '05',
      titulo: 'Seguimiento',
      descripcion: 'Acompañamiento integral hasta la ejecución y pago efectivo de la acreencia.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Cuánto tiempo tengo para demandar a mi empleador?',
      respuesta: 'En Colombia, el término general de prescripción de los derechos laborales es de 3 años, contados desde que la respectiva obligación se hizo exigible.',
    },
    {
      pregunta: '¿Cuánto puede costar un proceso laboral individual?',
      respuesta: 'Ofrecemos esquemas flexibles. En muchos casos de representación de trabajadores, trabajamos bajo cuota de litis (porcentaje sobre lo recuperado).',
    },
    {
      pregunta: '¿Es mejor conciliar o ir a juicio?',
      respuesta: 'Depende de la solidez probatoria de tu caso. Siempre buscamos una conciliación favorable rápida; si no hay acuerdo justo, acudimos a la vía judicial.',
    },
    {
      pregunta: '¿Qué documentos necesito para iniciar una reclamación?',
      respuesta: 'Copia del contrato de trabajo, cartas de despido o renuncia, comprobantes de pago de nómina, extractos de pensión/cesantías y comunicaciones relevantes.',
    },
    {
      pregunta: '¿Puedo demandar si firmé una carta de renuncia?',
      respuesta: 'Sí, si la renuncia fue inducida, presionada o coaccionada por el empleador (renuncia provocada / despido indirecto).',
    },
  ]

  const normas = [
    {
      nombre: 'Código Sustantivo del Trabajo (CST)',
      detalle: 'Artículos 22 al 75 sobre elementos del contrato, modalidades y terminación.',
    },
    {
      nombre: 'Ley 789 de 2002',
      detalle: 'Normas sobre indemnización por despido sin justa causa y jornada de trabajo.',
    },
    {
      nombre: 'Código Procesal del Trabajo',
      detalle: 'Procedimientos procesales ordinarios y especiales de la jurisdicción laboral.',
    },
    {
      nombre: 'Precedentes Corte Suprema de Justicia',
      detalle: 'Jurisprudencia de la Sala de Casación Laboral sobre estabilidad reinforced.',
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
            titulo="Derecho Laboral Individual: Protegemos tu Relación de Trabajo"
            subtitulo="Defensa integral de trabajadores y empleadores en conflictos laborales individuales bajo el CST colombiano"
            breadcrumbActual="Derecho Laboral Individual"
          />

          {/* Sección explicativa: ¿Qué es? */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <h2 className="font-display font-bold text-h2 text-text-primary">
                ¿Qué es el Derecho Laboral Individual?
              </h2>
              <div className="space-y-4 font-body text-text-secondary text-body leading-relaxed">
                <p>
                  El Derecho Laboral Individual regula las relaciones jurídicas que nacen entre un trabajador y un empleador. Su objetivo principal es equilibrar la subordinación propia de la relación laboral garantizando condiciones dignas, pagos justos y cumplimiento de las obligaciones contractuales.
                </p>
                <p>
                  A diferencia del Derecho Laboral Colectivo (que involucra sindicatos y negociaciones grupales), el individual abarca situaciones directas como la contratación, el pago de salarios y prestaciones, las sanciones disciplinarias y la terminación del contrato de trabajo bajo el marco del Código Sustantivo del Trabajo (CST).
                </p>
              </div>
            </div>
          </section>

          {/* Grid de Casos */}
          <CasosGrid casos={casos} />

          {/* Proceso */}
          <ProcesoServicio pasos={pasos} />

          {/* FAQ */}
          <FAQAcordeon faqs={faqs} />

          {/* Legislación */}
          <LegislacionAplicable normas={normas} />

          {/* Banner CTA Final */}
          <CTAFinal />

          {/* Disclaimer Legal visible antes del footer */}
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
