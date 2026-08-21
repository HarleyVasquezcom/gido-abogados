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
import { Badge } from '@/components/ui/Badge'
import { Landmark } from 'lucide-react'

export const metadata = {
  title: 'Abogado Derecho Administrativo Laboral Colombia | Empleado Público | GIDO Abogados',
  description: 'Defensa de empleados públicos, carrera administrativa y recursos contra actos del MINTRABAJO en Colombia. Expertos en derecho administrativo laboral — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/derecho-administrativo-laboral',
  },
}

export default function DerechoAdministrativoLaboralPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Derecho Administrativo Laboral',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría en carrera administrativa, actos administrativos laborales y defensa de empleados públicos en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Carrera Administrativa',
      descripcion: 'Defensa en concursos de méritos de la CNSC, nombramientos en encargo, retiros e insubsistencias.',
    },
    {
      titulo: 'Nulidad y Restablecimiento',
      descripcion: 'Demandas (CPACA Art. 138) para anular actos administrativos desfavorables y exigir reintegro más salarios caídos.',
    },
    {
      titulo: 'Procesos Disciplinarios',
      descripcion: 'Representación ante la Procuraduría General de la Nación y Control Interno Disciplinario de entidades públicas.',
    },
    {
      titulo: 'Vía Gubernativa',
      descripcion: 'Redacción e interposición de recursos de reposición y apelación contra actos administrativos laborales (plazo 10 días).',
    },
    {
      titulo: 'Acoso Laboral en el Estado',
      descripcion: 'Procedimientos especiales para servidores públicos bajo la Ley 1010 de 2006.',
    },
    {
      titulo: 'Pensiones de Servidores Públicos',
      descripcion: 'Reliquidación de pensiones de regímenes especiales y aportes del sector público.',
    },
  ]

  const procesoAdmin = [
    {
      numero: '01',
      titulo: 'Acto Administrativo',
      descripcion: 'Notificación del acto administrativo que afecta los derechos del servidor público.',
    },
    {
      numero: '02',
      titulo: 'Recursos Gubernativos',
      descripcion: 'Interposición prioritaria de recursos de reposición y apelación dentro de los 10 días hábiles.',
    },
    {
      numero: '03',
      titulo: 'Agotamiento de Vía',
      descripcion: 'Agotamiento formal de la vía administrativa como requisito previo a la demanda judicial.',
    },
    {
      numero: '04',
      titulo: 'Demanda CPACA',
      descripcion: 'Radicación de la demanda de Nulidad y Restablecimiento del Derecho ante la Jurisdicción Contenciosa.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Pueden declararme insubsistente si soy empleado público de carrera administrativa?',
      respuesta: 'No arbitrariamente. Un empleado de carrera administrativa goza de estabilidad reforzada y solo puede ser retirado por calificación insatisfactoria, sanción disciplinaria o supresión del cargo en reestructuración justificada.',
    },
    {
      pregunta: '¿Cuánto tiempo tengo para demandar un acto administrativo laboral?',
      respuesta: 'El término de caducidad para la acción de nulidad y restablecimiento del derecho de carácter laboral es de cuatro (4) meses contados a partir de la notificación del acto que agotó la vía gubernativa.',
    },
    {
      pregunta: '¿Qué diferencia hay entre empleado público y trabajador oficial?',
      respuesta: 'El empleado público se vincula por nombramiento/posesión y se rige por el derecho administrativo; el trabajador oficial firma contrato de trabajo y se rige por el CST (ej. trabajadores de obras públicas o empresas industriales del Estado).',
    },
    {
      pregunta: '¿Qué hago si la entidad no responde a mi recurso de reposición o apelación?',
      respuesta: 'Transcurridos dos (2) meses sin respuesta, se configura el silencio administrativo negativo, permitiendo acudir directamente a la vía judicial.',
    },
  ]

  const normas = [
    {
      nombre: 'Ley 909 de 2004',
      detalle: 'Regula el empleo público, la carrera administrativa y la gerencia pública en Colombia.',
    },
    {
      nombre: 'Ley 1437 de 2011 (CPACA)',
      detalle: 'Código de Procedimiento Administrativo y de lo Contencioso Administrativo.',
    },
    {
      nombre: 'Ley 1952 de 2019 / Código General Disciplinario',
      detalle: 'Régimen de faltas, sanciones y debido proceso disciplinario para los servidores públicos.',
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
            titulo="Derecho Administrativo Laboral: Defensa del Empleado Público"
            subtitulo="Asesoría en carrera administrativa, actos administrativos laborales, procesos disciplinarios y relaciones de trabajo con entidades estatales"
            breadcrumbActual="Derecho Administrativo Laboral"
          />

          {/* Specialised Banner */}
          <section className="py-6 bg-blue-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center space-x-3 text-sm font-heading font-bold">
              <Landmark size={22} className="text-status-warning" />
              <span>Servicio Especializado en Empleo Público y Jurisdicción Contencioso Administrativa</span>
            </div>
          </section>

          {/* Comparativa Empleado Público vs Trabajador Oficial */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Diferenciación Jurídica</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Empleado Público vs. Trabajador Oficial
                </h2>
              </div>

              <div className="overflow-x-auto bg-white rounded-card shadow-card border border-silver-medium">
                <table className="w-full text-left font-body text-sm">
                  <thead className="bg-blue-primary text-white font-heading">
                    <tr>
                      <th className="p-4 rounded-tl-card">Aspecto</th>
                      <th className="p-4">Empleado Público</th>
                      <th className="p-4 rounded-tr-card">Trabajador Oficial</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-silver-medium text-text-primary">
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Marco Legal</td>
                      <td className="p-4 text-text-secondary">Ley 909 de 2004 / Régimen Especial</td>
                      <td className="p-4 text-text-secondary">CST + Convención Colectiva</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Vinculación</td>
                      <td className="p-4 text-text-secondary">Acto Administrativo (Nombramiento / Posesión)</td>
                      <td className="p-4 text-text-secondary">Contrato de Trabajo por escrito</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Jurisdicción</td>
                      <td className="p-4 text-text-secondary">Contencioso Administrativa (Jueces Administrativos)</td>
                      <td className="p-4 text-text-secondary">Jurisdicción Ordinaria Laboral</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Retiro del Servicio</td>
                      <td className="p-4 text-text-secondary">Acto motivado susceptible de recusación y demanda</td>
                      <td className="p-4 text-text-secondary">Terminación contractual ordinaria/indemnizada</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <CasosGrid casos={casos} />
          <ProcesoServicio pasos={procesoAdmin} />
          <FAQAcordeon faqs={faqs} />
          <LegislacionAplicable normas={normas} />
          <CTAFinal />

          <section className="py-8 bg-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DisclaimerLegal>
                Este contenido es informativo y no constituye asesoría jurídica. Los plazos de caducidad en materia administrativa laboral son de cuatro (4) meses estrictos. Consulta a tiempo.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
