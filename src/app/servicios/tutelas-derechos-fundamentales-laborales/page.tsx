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
import { Card } from '@/components/ui/Card'
import { Zap, ShieldCheck } from 'lucide-react'

export const metadata = {
  title: 'Abogado Tutela Laboral Colombia | Derechos Fundamentales Trabajo | GIDO Abogados',
  description: 'Presentamos tutelas laborales por vulneración de mínimo vital, estabilidad reforzada, libertad sindical y más. Respuesta en 10 días — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/tutelas-derechos-fundamentales-laborales',
  },
}

export default function TutelasDerechosFundamentalesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Tutelas por Derechos Fundamentales Laborales',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Presentación y seguimiento de acciones de tutela por vulneración de derechos fundamentales en el contexto laboral colombiano',
    areaServed: 'CO',
  }

  const derechosTutelables = [
    {
      titulo: 'Mínimo Vital',
      descripcion: 'Procedente ante la falta de pago de salarios o incapacidades por más de dos meses que afecten la subsistencia básica del trabajador y su familia.',
    },
    {
      titulo: 'Estabilidad Laboral Reforzada',
      descripcion: 'Amparo inmediato contra el despido de trabajadoras gestantes, personas con fuero de salud, discapacidad o prepensionados.',
    },
    {
      titulo: 'Derecho a la Salud y Seguridad Social',
      descripcion: 'Protección cuando la omisión de aportes por parte del empleador impide la atención médica urgente o el reconocimiento de licencias.',
    },
    {
      titulo: 'Igualdad y No Discriminación',
      descripcion: 'Protección frente a tratos degradantes, discriminación salarial o despido fundado en género, raza, religión u orientación sexual.',
    },
    {
      titulo: 'Libertad Sindical',
      descripcion: 'Acción contra represalias, despidos o persecución dirigida a trabajadores por crear o afiliarse a organizaciones sindicales.',
    },
    {
      titulo: 'Debido Proceso Disciplinario',
      descripcion: 'Tutela contra sanciones o despidos impuestos sin respetar el derecho a la defensa y contradicción previa.',
    },
  ]

  const casosExitosos = [
    {
      titulo: 'Reintegro por Maternidad',
      descripcion: 'Trabajadora en estado de gestación despedida sin autorización del Inspector del Trabajo. Resultado: Reintegro e indemnización en 10 días.',
    },
    {
      titulo: 'Pago de Incapacidades Prolongadas',
      descripcion: 'EPS y ARL se negaban a cancelar 180 días de incapacidad. Resultado: Orden judicial de pago inmediato en fallo de tutela.',
    },
    {
      titulo: 'Suspensión de Traslado Injustificado',
      descripcion: 'Traslado arbitrario a otra ciudad de directivo sindical. Resultado: Suspensión de la medida por afectación al fuero sindical.',
    },
    {
      titulo: 'Protección al Mínimo Vital',
      descripcion: 'Empresa adeudaba tres meses de salario a trabajador con familia a cargo. Resultado: Pago prioritario en menos de 10 días.',
    },
  ]

  const procesoTutela = [
    {
      numero: '01',
      titulo: 'Redacción e Interposición (Día 0)',
      descripcion: 'Elaboración urgente del escrito de tutela sustentado en jurisprudencia de la Corte Constitucional y radicación ante juez.',
    },
    {
      numero: '02',
      titulo: 'Admisión y Medida Cautelar (Día 1-2)',
      descripcion: 'El juez admite la acción y puede decretar la suspensión provisional de la orden de despido o traslado.',
    },
    {
      numero: '03',
      titulo: 'Contestación de la Empresa (Día 3-5)',
      descripcion: 'Se otorga término al empleador o entidad para rendir informe bajo gravedad de juramento.',
    },
    {
      numero: '04',
      titulo: 'Fallo Constitucional (Máx. Día 10)',
      descripcion: 'Sentencia de cumplimiento inmediato protegiendo el derecho fundamental vulnerado.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Puede interponerse una acción de tutela contra un empleador privado?',
      respuesta: 'Sí. Procede contra particulares cuando existe estado de subordinación o indefensión, situación que se configura siempre en la relación de trabajo.',
    },
    {
      pregunta: '¿La tutela reemplaza a la demanda laboral ordinaria?',
      respuesta: 'No. La tutela es un mecanismo transitorio o definitivo de protección urgente. No juzga controversias económicas complejas, pero sí la vulneración flagrante a derechos fundamentales.',
    },
    {
      pregunta: '¿Qué ocurre si el empleador no cumple el fallo de tutela en 48 horas?',
      respuesta: 'Se promueve un trámite de desacato. El juez puede sancionar al representante legal con arresto hasta de 6 meses y multas de hasta 20 salarios mínimos.',
    },
    {
      pregunta: '¿Se puede impugnar una tutela si el fallo de primer grado es negativo?',
      respuesta: 'Sí. Se cuenta con un término de tres (3) días hábiles siguientes a la notificación para impugnar ante el juez superior jerárquico.',
    },
  ]

  const normas = [
    {
      nombre: 'Constitución Política Art. 86',
      detalle: 'Consagra la Acción de Tutela para la protección inmediata de los derechos constitucionales fundamentales.',
    },
    {
      nombre: 'Decreto 2591 de 1991',
      detalle: 'Reglamenta el trámite y procedimiento de la Acción de Tutela en Colombia.',
    },
    {
      nombre: 'Jurisprudencia Unificada Corte Constitucional',
      detalle: 'Sentencias SU-049/17 y SU-519/19 sobre estabilidad laboral reforzada y protección al mínimo vital.',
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
            titulo="Tutela Laboral: Protección Inmediata de tus Derechos Fundamentales"
            subtitulo="La tutela es el mecanismo preferente y ágil del ordenamiento colombiano. Te defendemos en 10 días hábiles ante vulneraciones graves en el trabajo"
            breadcrumbActual="Tutelas por Derechos Fundamentales"
          />

          {/* Specialised Banner & Urgency Badge */}
          <section className="py-6 bg-blue-dark text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-center gap-4 text-center">
              <div className="flex items-center space-x-2 text-sm font-heading font-bold">
                <Zap size={22} className="text-status-warning" />
                <span>Servicio Especializado de Protección Constitucional Urgente</span>
              </div>
              <Badge variant="nuevo" className="bg-white text-blue-dark font-bold text-xs py-1.5 px-4 shadow">
                ⚡ Respuesta Preferente en 10 Días Hábiles
              </Badge>
            </div>
          </section>

          {/* Timeline Casos Exitosos */}
          <section className="py-16 bg-silver-light/50 border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Precedentes y Resultados</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Casos de Tutela Laboral Exitosos
                </h2>
                <p className="font-body text-text-secondary text-body">
                  Ejemplos reales donde la acción de tutela ha devuelto la tranquilidad a los trabajadores.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {casosExitosos.map((caso, index) => (
                  <Card key={index} className="space-y-3 bg-white border-blue-primary/20">
                    <div className="p-2.5 bg-blue-pale text-blue-primary rounded-btn w-fit">
                      <ShieldCheck size={24} />
                    </div>
                    <h3 className="font-heading font-bold text-base text-text-primary">{caso.titulo}</h3>
                    <p className="font-body text-xs text-text-secondary leading-relaxed">{caso.descripcion}</p>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <CasosGrid casos={derechosTutelables} tituloSection="Derechos Fundamentales Tutelables" subtituloSection="Causales específicas amparadas por la jurisprudencia constitucional colombiana." />
          <ProcesoServicio pasos={procesoTutela} />
          <FAQAcordeon faqs={faqs} />
          <LegislacionAplicable normas={normas} />
          <CTAFinal />

          <section className="py-8 bg-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DisclaimerLegal>
                Este contenido es informativo y no constituye asesoría jurídica. La procedencia de la tutela depende del cumplimiento estricto del requisito de subsidiariedad e inminencia del perjuicio.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
