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

import { ShieldAlert } from 'lucide-react'

export const metadata = {
  title: 'Abogado Derecho Penal Laboral Colombia | Delitos Laborales | GIDO Abogados',
  description: 'Defensa técnica especializada en conductas delictivas en el ámbito laboral. Estafa, acoso sexual, fraude en seguridad social. Consulta reservada — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/derecho-penal-laboral',
  },
}

export default function DerechoPenalLaboralPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Derecho Penal Laboral',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Defensa en conductas laborales con consecuencias penales en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Fraude a la Seguridad Social',
      descripcion: 'Defensa o denuncia en casos de falsificación de planillas PILA, evasió e elusión masiva de aportes.',
    },
    {
      titulo: 'Acoso Sexual en el Trabajo',
      descripcion: 'Representación penal (Art. 210A Código Penal) ante chantajes o abusos amparados en subordinación laboral.',
    },
    {
      titulo: 'Atentados contra Libertad de Trabajo',
      descripcion: 'Defensa en delitos de perturbación del trabajo, coerción a sindicatos o restricción ilegal de empleo.',
    },
    {
      titulo: 'Homicidio / Lesiones Culpables',
      descripcion: 'Responsabilidad penal de directivos y encargados de SST por accidentes laborales mortales con culpa grave.',
    },
    {
      titulo: 'Abuso de Confianza y Hurto',
      descripcion: 'Representación a empresas por apropiación indebida de bienes, clientes o secretos por parte de empleados.',
    },
    {
      titulo: 'Falsedad en Documentos Laborales',
      descripcion: 'Investigación y querellas por falsificación de incapacidades médicas, títulos o certificaciones.',
    },
  ]

  const rutaPenal = [
    {
      numero: '01',
      titulo: 'Evaluación de Riesgo',
      descripcion: 'Análisis dogmático penal y laboral del caso para determinar existencia de conducta punible.',
    },
    {
      numero: '02',
      titulo: 'Denuncia / Querella',
      descripcion: 'Redacción y radicación técnica ante la Fiscalía General de la Nación.',
    },
    {
      numero: '03',
      titulo: 'Investigación Previa',
      descripcion: 'Acompañamiento en indagación preliminar, entrevistas y aporte de elementos probatorios.',
    },
    {
      numero: '04',
      titulo: 'Representación Penal',
      descripcion: 'Asistencia técnica en audiencias de imputación, acusación y juicio oral.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Un conflicto laboral puede convertirse en un proceso penal?',
      respuesta: 'Sí. Cuando la conducta trasciende el incumplimiento contractual e incurre en tipos penales como acoso sexual, falsedad, estafa o fraude a la seguridad social.',
    },
    {
      pregunta: '¿El empleador puede ir a la cárcel por un accidente de trabajo mortal?',
      respuesta: 'Si se demuestra negligencia grave o inobservancia intencional del SG-SST, puede configurarse un homicidio culposo para los responsables de la seguridad en la empresa.',
    },
    {
      pregunta: '¿Qué penas tiene el acoso sexual laboral en Colombia?',
      respuesta: 'El Artículo 210A del Código Penal contempla penas de prisión de 1 a 3 años para quien valiéndose de su superioridad laboral acose a otra persona con fines sexuales.',
    },
    {
      pregunta: '¿Es delito no consignar las retenciones de seguridad social?',
      respuesta: 'Sí. El delito de omisión del agente retenedor o recaudador castiga con prisión la no consignación de aportes descontados al trabajador.',
    },
  ]

  const normas = [
    {
      nombre: 'Código Penal (Ley 599 de 2000)',
      detalle: 'Artículos 200 (Violación a libertad de trabajo), 210A (Acoso sexual) y delitos contra el patrimonio.',
    },
    {
      nombre: 'Código de Procedimiento Penal (Ley 906 de 2004)',
      detalle: 'Normatividad del sistema penal acusatorio para la investigación y juzgamiento.',
    },
    {
      nombre: 'Ley 1562 de 2012',
      detalle: 'Responsabilidades penales y administrativas derivadas del Sistema de Riesgos Laborales.',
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
            titulo="Derecho Penal Laboral: Defensa Técnica Especializada"
            subtitulo="Representación integral en delitos cometidos en el ámbito de las relaciones de trabajo en Colombia. Confidencialidad y rigor absoluto"
            breadcrumbActual="Derecho Penal Laboral"
          />

          {/* Specialised Banner */}
          <section className="py-6 bg-blue-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center space-x-3 text-sm font-heading font-bold">
              <ShieldAlert size={22} className="text-status-warning" />
              <span>Servicio Especializado de Alta Complejidad Penal y Laboral</span>
            </div>
          </section>

          <CasosGrid casos={casos} />
          <ProcesoServicio pasos={rutaPenal} />
          <FAQAcordeon faqs={faqs} />
          <LegislacionAplicable normas={normas} />
          <CTAFinal />

          <section className="py-8 bg-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DisclaimerLegal>
                Este contenido es informativo y no constituye asesoría jurídica. Para asuntos penales laborales urgentes, consulte confidencialmente con nuestros abogados.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
