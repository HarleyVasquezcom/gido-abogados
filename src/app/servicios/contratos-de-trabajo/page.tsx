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
import { AlertTriangle } from 'lucide-react'

export const metadata = {
  title: 'Abogado Contratos de Trabajo Colombia | Redacción y Revisión | GIDO Abogados',
  description: 'Redacción y revisión de contratos laborales en Colombia. Protegemos a trabajadores y empleadores. Detectamos cláusulas abusivas. Consulta gratuita — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/contratos-de-trabajo',
  },
}

export default function ContratosDeTrabajoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Contratos de Trabajo',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Redacción, revisión y litigios relacionados con contratos de trabajo en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Redacción de Contratos',
      descripcion: 'Elaboración de contratos laborales estructurados a la medida para empresas y cargos específicos.',
    },
    {
      titulo: 'Revisión Pre-firma',
      descripcion: 'Análisis detallado antes de firmar para detectar e invalidar cláusulas abusivas o ilegales.',
    },
    {
      titulo: 'Modificaciones y Otrosí',
      descripcion: 'Redacción de adendas, cambiantes de función, traslados y ajustes salariales ajustados a la ley.',
    },
    {
      titulo: 'Nulidad de Cláusulas',
      descripcion: 'Impugnación de exclusividades desproporcionadas, renuncia de derechos e indemnizaciones irrisorias.',
    },
    {
      titulo: 'Modalidades Especiales',
      descripcion: 'Asesoría y contratos para Teletrabajo (Ley 1221), Trabajo en Casa y contratos por turnos.',
    },
    {
      titulo: 'Contrato Realidades',
      descripcion: 'Demanda de declaración de contrato de trabajo oculto bajo contratos de prestación de servicios.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Puedo firmar un contrato laboral verbal en Colombia?',
      respuesta: 'Sí. El contrato verbal es totalmente válido y por ley se presume celebrado a término indefinido con todas las prestaciones sociales del CST.',
    },
    {
      pregunta: '¿Qué pasa si mi contrato no menciona el salario exacto?',
      respuesta: 'A falta de estipulación expresa, se presume el salario que ordinariamente se paga por la misma labor en la región, nunca inferior al SMMLV.',
    },
    {
      pregunta: '¿Cuándo es ilegal una cláusula de no competencia?',
      respuesta: 'Cuando pretenda impedir de forma absoluta el derecho constitucional al trabajo sin una compensación económica justa o si excede límites de tiempo y espacio razonables.',
    },
    {
      pregunta: '¿Mi contrato de prestación de servicios puede ser laboral?',
      respuesta: 'Sí, bajo el principio constitucional de "primacía de la realidad sobre las formas", si existen prestación personal, salario y subordinación continuada.',
    },
    {
      pregunta: '¿Qué es el periodo de prueba y cuánto puede durar?',
      respuesta: 'Es la etapa inicial para evaluar aptitudes. Debe constar por escrito y no puede exceder de dos (2) meses (o la quinta parte en contratos a término fijo menor a un año).',
    },
  ]

  const normas = [
    {
      nombre: 'CST Artículos 22 a 45',
      detalle: 'Definición, elementos esenciales, capacidad para contratar y modalidades.',
    },
    {
      nombre: 'CST Artículo 46',
      detalle: 'Requisitos de forma, prórrogas y preaviso en el contrato a término fijo.',
    },
    {
      nombre: 'Ley 1221 de 2008 y Ley 2121 de 2021',
      detalle: 'Reglamentación del Teletrabajo y la modalidad de Trabajo en Casa en Colombia.',
    },
    {
      nombre: 'Constitución Política Art. 53',
      detalle: 'Principio de primacía de la realidad e irrenunciabilidad a los beneficios mínimos.',
    },
  ]

  const alertas = [
    'Cláusulas de "no competencia" o permanencia mínima con multas desproporcionadas.',
    'Estipulación de salario en especie superior al 50% del salario total.',
    'Pactos de renuncia o descuento ilegal de prestaciones sociales y vacaciones.',
    'Clasificación errónea como contrato comercial para ocultar subordinación laboral.',
    'Exclusión injustificada de auxilio de transporte o recargos nocturnos/festivos.',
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
            titulo="Contratos de Trabajo: Redacción, Revisión y Protección Legal"
            subtitulo="Asesoría en todos los tipos de contrato laboral colombiano. Protegemos los intereses de trabajadores y empleadores con rigor legal"
            breadcrumbActual="Contratos de Trabajo"
          />

          {/* Tipos de Contrato Tabla */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Modalidades Contractuales</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Tipos de Contrato Laboral en Colombia
                </h2>
              </div>

              <div className="overflow-x-auto bg-white rounded-card shadow-card border border-silver-medium">
                <table className="w-full text-left font-body text-sm">
                  <thead className="bg-blue-primary text-white font-heading">
                    <tr>
                      <th className="p-4 rounded-tl-card">Tipo</th>
                      <th className="p-4">Duración</th>
                      <th className="p-4 rounded-tr-card">Características Clave</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-silver-medium text-text-primary">
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Término Indefinido</td>
                      <td className="p-4 text-text-secondary">Sin fecha de vencimiento</td>
                      <td className="p-4 text-text-secondary">Mayor estabilidad laboral, indemnización por antigüedad en despido injusto.</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Término Fijo</td>
                      <td className="p-4 text-text-secondary">De 1 día hasta 3 años</td>
                      <td className="p-4 text-text-secondary">Debe constar por escrito. Requiere preaviso de no prórroga con 30 días de antelación.</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Obra o Labor</td>
                      <td className="p-4 text-text-secondary">Duración de la obra contratada</td>
                      <td className="p-4 text-text-secondary">El contrato finaliza con la terminación de la labor específica encomendada.</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Ocasional / Accidental</td>
                      <td className="p-4 text-text-secondary">Máximo 30 días</td>
                      <td className="p-4 text-text-secondary">Para labores extraordinarias distintas a las actividades normales de la empresa.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Señales de Alerta */}
          <section className="py-16 bg-silver-light/40">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="text-center space-y-3">
                <Badge variant="default">Prevención de Riesgos</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Señales de Alerta en un Contrato de Trabajo
                </h2>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-card border border-silver-medium shadow-card space-y-4">
                {alertas.map((alerta, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-sm font-body text-text-primary">
                    <AlertTriangle size={20} className="shrink-0 text-status-warning mt-0.5" />
                    <span>{alerta}</span>
                  </div>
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
                Este contenido es informativo y no constituye asesoría jurídica. Para orientación específica sobre tu contrato, consulta con uno de nuestros abogados.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
