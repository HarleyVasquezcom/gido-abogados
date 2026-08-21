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
import { HeartPulse } from 'lucide-react'

export const metadata = {
  title: 'Responsabilidad Civil del Empleador | Indemnización Accidente de Trabajo | GIDO Abogados',
  description: 'Reclamación de indemnización plena de perjuicios por accidentes y enfermedades laborales en Colombia. Culpa patronal Art. 216 CST — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/responsabilidad-civil-empleador',
  },
}

export default function ResponsabilidadCivilEmpleadorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Responsabilidad Civil del Empleador',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Indemnizaciones plenas por accidentes y enfermedades laborales en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Culpa Patronal (Art. 216 CST)',
      descripcion: 'Demanda de indemnización plena y ordinaria de perjuicios demostrando la culpa del empleador en la ocurrencia del evento.',
    },
    {
      titulo: 'Accidentes de Trabajo Mortales',
      descripcion: 'Reclamación de perjuicios morales, materiales y vida de relación a favor de la familia del trabajador fallecido.',
    },
    {
      titulo: 'Enfermedades Laborales',
      descripcion: 'Indemnizaciones por secuelas irreversibles derivadas de falta de elementos de protección o exposición a riesgos.',
    },
    {
      titulo: 'Lucro Cesante y Daño Emergente',
      descripcion: 'Cálculo económico de ingresos dejados de percibir y gastos médicos directos causados por el accidente.',
    },
    {
      titulo: 'Daño a la Vida de Relación',
      descripcion: 'Resarcimiento por la afectación a las actividades placenteras, deportivas y sociales de la víctima.',
    },
    {
      titulo: 'Defensa de Empresas',
      descripcion: 'Representación a empleadores demostrando el cumplimiento riguroso de normas de SG-SST y fuerza mayor.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Cuál es la diferencia entre lo que paga la ARL y la indemnización plena del empleador?',
      respuesta: 'La ARL cubre prestaciones tarifadas (pensiones de invalidez, incapacidades). Si hubo culpa del empleador (Art. 216 CST), este debe pagar la indemnización PLENA e integral de todos los perjuicios sufridos.',
    },
    {
      pregunta: '¿Qué se debe probar para ganar una demanda por culpa patronal?',
      respuesta: 'Se debe probar la existencia del daño, el incumplimiento de deberes de protección/seguridad por parte del empleador y la relación de causalidad entre la negligencia y el accidente.',
    },
    {
      pregunta: '¿Quiénes pueden demandar si el trabajador fallece en un accidente de trabajo?',
      respuesta: 'Pueden demandar el cónyuge o compañero permanente, los hijos, los padres y los hermanos que hayan sufrido perjuicio moral o económico con la muerte.',
    },
    {
      pregunta: '¿Cuánto tiempo hay para interponer esta demanda?',
      respuesta: 'El término ordinario de prescripción es de tres (3) años, contados desde la fecha del accidente o desde que se diagnostica la secuela o invalidez.',
    },
  ]

  const normas = [
    {
      nombre: 'CST Artículo 216',
      detalle: 'Regula la culpa suficiente del empleador y la obligación de indemnizar plenamente al trabajador o sus allegados.',
    },
    {
      nombre: 'Ley 1562 de 2012',
      detalle: 'Modifica el Sistema de Riesgos Laborales y define el Accidente de Trabajo y Enfermedad Laboral.',
    },
    {
      nombre: 'Código Civil Artículo 2341',
      detalle: 'Norma general de responsabilidad extracontractual aplicable supletoriamente a perjuicios morales y materiales.',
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
            titulo="Responsabilidad Civil del Empleador: Indemnización Plena de Perjuicios"
            subtitulo="Reclamación de indemnización integral (moral y material) por accidentes de trabajo y enfermedades laborales derivados de culpa patronal (Art. 216 CST)"
            breadcrumbActual="Responsabilidad Civil del Empleador"
          />

          {/* Specialised Banner */}
          <section className="py-6 bg-blue-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center space-x-3 text-sm font-heading font-bold">
              <HeartPulse size={22} className="text-status-warning" />
              <span>Servicio Especializado en Reparación Integral de Daños Laborales</span>
            </div>
          </section>

          {/* Comparativa ARL vs Culpa Patronal */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Aclaración Conceptual</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Cobertura ARL vs. Indemnización Plena del Empleador
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 bg-silver-light rounded-card border border-silver-medium space-y-4">
                  <h3 className="font-display font-bold text-h3 text-text-primary">Cobertura Tarifada ARL</h3>
                  <p className="font-body text-sm text-text-secondary">
                    Es el amparo automático que otorga la Aseguradora de Riesgos Laborales. Cubre gastos médicos, subsidios por incapacidad temporal y pensión de invalidez o sobrevivientes según tarifas legales. **No requiere probar culpa.**
                  </p>
                </div>

                <div className="p-8 bg-blue-pale/50 rounded-card border border-blue-primary/40 space-y-4">
                  <h3 className="font-display font-bold text-h3 text-blue-dark">Indemnización Plena (Art. 216 CST)</h3>
                  <p className="font-body text-sm text-text-primary">
                    A cargo del **empleador cuando hubo negligencia o falta de prevención**. Incluye daño emergente, lucro cesante consolidado y futuro, perjuicios morales y daño a la vida de relación sin límites tarifarios.
                  </p>
                </div>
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
                Este contenido es informativo y no constituye asesoría jurídica. Para la tasación exacta de un perjuicio por accidente laboral, consulte con nuestros abogados.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
