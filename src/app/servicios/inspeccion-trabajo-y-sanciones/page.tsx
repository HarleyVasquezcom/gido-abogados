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
import { Search, CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Abogado Inspección del Trabajo y Sanciones MINTRABAJO Colombia | GIDO Abogados',
  description: 'Defensa ante inspecciones del MINTRABAJO. Recursos contra sanciones laborales. Denuncias de trabajadores. Preparación para visitas de inspección — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/inspeccion-trabajo-y-sanciones',
  },
}

export default function InspeccionTrabajoYSancionesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Inspección del Trabajo y Sanciones',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría a empresas ante inspecciones del MINTRABAJO y representación de trabajadores en denuncias laborales en Colombia',
    areaServed: 'CO',
  }

  const causasSancion = [
    {
      titulo: 'No pago de Horas Extras',
      descripcion: 'Incumplimiento en el registro y pago de recargos nocturnos, dominicales y trabajo suplementario.',
    },
    {
      titulo: 'No Pago de Prestaciones',
      descripcion: 'Retención o cálculo deficiente de cesantías, intereses, prima de servicios y vacaciones.',
    },
    {
      titulo: 'Evasión de Seguridad Social',
      descripcion: 'Falta de afiliación o mora en aportes a Salud, Pensión y Aseguradora de Riesgos Laborales (ARL).',
    },
    {
      titulo: 'Ausencia de RIT',
      descripcion: 'Falta de Reglamento Interno de Trabajo o no publicación/notificación según la ley.',
    },
    {
      titulo: 'Acoso Laboral',
      descripcion: 'Inexistencia o inoperancia del Comité de Convivencia Laboral en la empresa.',
    },
    {
      titulo: 'Trabajo Infantil',
      descripcion: 'Contratación de menores de edad sin la autorización expresa del Inspector de Trabajo.',
    },
    {
      titulo: 'Discriminación Laboral',
      descripcion: 'Prácticas o despidos basados en género, salud, maternidad o filiación sindical.',
    },
    {
      titulo: 'Incumplimiento SG-SST',
      descripcion: 'Inobservancia de los Estándares Mínimos del Sistema de Gestión de Seguridad y Salud en el Trabajo.',
    },
  ]

  const checklistPreparacion = [
    'Contratos de trabajo y otrosí por escrito de todo el personal activo e inactivo.',
    'Planillas integrales de liquidación de aportes (PILA) de los últimos tres (3) años.',
    'Comprobantes de pago de nómina y recibos de pago de prestaciones sociales firmados.',
    'Reglamento Interno de Trabajo adaptado a normas vigentes y publicado.',
    'Actas de constitución y reuniones del Comité de Convivencia Laboral y COPASST.',
    'Certificado de afiliación a la ARL y reporte del estado del SG-SST (Res. 0312).',
  ]

  const faqs = [
    {
      pregunta: '¿Puede un empleador impedir el ingreso del Inspector de Trabajo a las instalaciones?',
      respuesta: 'No. El Inspector del Trabajo es autoridad administrativa y tiene libre acceso a centros de trabajo. Impedir su labor constituye infracción grave sancionada con multa.',
    },
    {
      pregunta: '¿De cuánto son las multas que impone el Ministerio del Trabajo en Colombia?',
      respuesta: 'Las multas van desde 1 hasta 5.000 salarios mínimos mensuales vigentes (SMMLV) según la gravedad de la falta, el tamaño de la empresa y la reincidencia.',
    },
    {
      pregunta: '¿Cómo presento una queja o denuncia ante el MINTRABAJO?',
      respuesta: 'Se puede radicar una querella administrativa presencialmente o en la sede electrónica del Ministerio, detallando los hechos e identificando la empresa.',
    },
    {
      pregunta: '¿Se puede impugnar una multa impuesta por un Inspector de Trabajo?',
      respuesta: 'Sí. Proceden los recursos de reposición ante el mismo inspector y apelación ante el Director Territorial dentro de los 10 días hábiles siguientes a la notificación.',
    },
  ]

  const normas = [
    {
      nombre: 'CST Artículos 485 a 497',
      detalle: 'Facultades, fiscalización y sanciones de las autoridades administrativas del trabajo.',
    },
    {
      nombre: 'Ley 1610 de 2013',
      detalle: 'Regula las inspecciones del trabajo y los acuerdos de formalización laboral en Colombia.',
    },
    {
      nombre: 'Ley 1562 de 2012 y Decreto 1072 de 2015',
      detalle: 'Sanciones administrativas por incumplimientos en Seguridad y Salud en el Trabajo.',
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
            titulo="Inspección del Trabajo: Defensa ante el MINTRABAJO y Gestión de Sanciones"
            subtitulo="Asesoramos a empresas ante visitas de inspección y representamos a trabajadores en querellas y denuncias laborales ante el Ministerio del Trabajo"
            breadcrumbActual="Inspección del Trabajo y Sanciones"
          />

          {/* Specialised Banner */}
          <section className="py-6 bg-blue-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center space-x-3 text-sm font-heading font-bold">
              <Search size={22} className="text-status-warning" />
              <span>Servicio Especializado en Derecho Administrativo Sancionatorio Laboral</span>
            </div>
          </section>

          {/* Escala de Sanciones */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Régimen Sancionatorio</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Escala de Sanciones del MINTRABAJO
                </h2>
              </div>

              <div className="overflow-x-auto bg-white rounded-card shadow-card border border-silver-medium">
                <table className="w-full text-left font-body text-sm">
                  <thead className="bg-blue-primary text-white font-heading">
                    <tr>
                      <th className="p-4 rounded-tl-card">Tipo de Infracción</th>
                      <th className="p-4">Sanción Mínima</th>
                      <th className="p-4 rounded-tr-card">Sanción Máxima</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-silver-medium text-text-primary">
                    <tr>
                      <td className="p-4 font-semibold text-text-primary">Infracción General CST (Primera vez)</td>
                      <td className="p-4 text-status-success font-bold">1 SMMLV</td>
                      <td className="p-4 text-status-error font-bold">100 SMMLV</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-text-primary">Reincidencia en Infracción</td>
                      <td className="p-4 text-status-warning font-bold">2 SMMLV</td>
                      <td className="p-4 text-status-error font-bold">200 SMMLV</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-text-primary">Incumplimiento Ley de Acoso Laboral</td>
                      <td className="p-4 text-status-success font-bold">2 SMMLV</td>
                      <td className="p-4 text-status-warning font-bold">10 SMMLV</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-text-primary">Trabajo Infantil no Autorizado</td>
                      <td className="p-4 text-status-warning font-bold">30 SMMLV</td>
                      <td className="p-4 text-status-error font-bold">100 SMMLV</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-text-primary">Incumplimiento SG-SST (Grave)</td>
                      <td className="p-4 text-status-success font-bold">1 SMMLV</td>
                      <td className="p-4 text-status-error font-bold">500 SMMLV</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Checklist Empresas */}
          <section className="py-16 bg-silver-light/40">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="text-center space-y-3">
                <Badge variant="default">Prevención Preventiva</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Checklist de Preparación para Visitas del MINTRABAJO
                </h2>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-card border border-silver-medium shadow-card space-y-3">
                {checklistPreparacion.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-sm font-body text-text-primary">
                    <CheckCircle2 size={20} className="shrink-0 text-blue-primary mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <CasosGrid casos={causasSancion} tituloSection="Causas Comunes de Inspección y Sanción" subtituloSection="Factores de mayor riesgo fiscalizado por los inspectores del trabajo." />
          <FAQAcordeon faqs={faqs} />
          <LegislacionAplicable normas={normas} />
          <CTAFinal />

          <section className="py-8 bg-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DisclaimerLegal>
                Este contenido es informativo y no constituye asesoría jurídica. Las sanciones administrativas dependen de la clasificación de la empresa e investigación particular.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
