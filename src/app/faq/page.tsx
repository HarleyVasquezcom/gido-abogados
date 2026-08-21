import React from 'react'
import Link from 'next/link'
import { Navbar } from '@/components/layout/Navbar'
import { FAQAcordeon } from '@/components/servicios/FAQAcordeon'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { MessageCircle, HelpCircle } from 'lucide-react'

export const metadata = {
  title: 'Preguntas Frecuentes | GIDO Abogados',
  description: 'Resuelve tus dudas sobre derecho laboral, pensiones, tutelas y más. Preguntas frecuentes de GIDO Abogados — Colombia.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/faq',
  },
}

export default function FAQPage() {
  const allFaqs = [
    // Despidos y Liquidaciones
    {
      pregunta: '¿Cuándo se considera un despido injusto en Colombia?',
      respuesta: 'Cuando el contrato se termina unilateralmente por el empleador sin que exista ninguna de las 15 justas causas taxativas del Artículo 62 del Código Sustantivo del Trabajo (CST).',
    },
    {
      pregunta: '¿Puedo demandar si firmé carta de renuncia bajo presión?',
      respuesta: 'Sí. En el derecho laboral colombiano existe la figura del "despido indirecto" o autodespido cuando la renuncia es inducida, presionada o coaccionada por el empleador.',
    },
    {
      pregunta: '¿Qué incluye la liquidación final de un contrato?',
      respuesta: 'Salarios pendientes, cesantías e intereses, prima de servicios proporcional, vacaciones acumuladas y la indemnización por despido sin justa causa si aplica.',
    },
    {
      pregunta: '¿Cuánto tiempo tengo para reclamar mi liquidación?',
      respuesta: 'El término general de prescripción de los derechos laborales en Colombia es de tres (3) años contados desde que la obligación se hizo exigible.',
    },
    {
      pregunta: '¿Qué es la sanción moratoria y cuándo aplica?',
      respuesta: 'Es el pago de un día de salario por cada día de retardo en el pago de salarios y prestaciones sociales tras la terminación del contrato (Art. 65 CST).',
    },

    // Pensiones y Seguridad Social
    {
      pregunta: '¿Cuántas semanas necesito para pensionarme en Colombia?',
      respuesta: 'En Colpensiones (Régimen de Prima Media) se requieren 1.300 semanas. En los fondos privados (RAIS) se exige un capital suficiente o 1.150 semanas para la garantía de pensión mínima.',
    },
    {
      pregunta: '¿Cómo corrijo mi historia laboral en Colpensiones?',
      respuesta: 'Mediante una solicitud formal de corrección de historia laboral aportando planillas PILA, contratos o certificaciones que acrediten semanas no contabilizadas.',
    },
    {
      pregunta: '¿Puedo trasladarme de una AFP a Colpensiones si me faltan menos de 10 años para jubilarme?',
      respuesta: 'Por vía judicial sí es posible a través de una demanda de "Ineficacia de la Afiliación" demostrando falta de información o asesoría engañosa al momento del traslado.',
    },
    {
      pregunta: '¿Qué hago si me negaron la pensión de invalidez?',
      respuesta: 'Se interponen recursos de reposición y apelación contra la resolución, o una demanda ordinaria laboral demostrando los requisitos de la Ley 860 de 2003.',
    },
    {
      pregunta: '¿Qué es la indemnización sustitutiva de la pensión?',
      respuesta: 'Es la devolución de aportes o saldos que recibe la persona que cumple la edad de pensión pero no alcanza el número mínimo de semanas o capital exigido.',
    },

    // Acoso Laboral
    {
      pregunta: '¿Qué conductas constituyen acoso laboral bajo la Ley 1010 de 2006?',
      respuesta: 'Conductas persistentes y demostrables de maltrato, persecución, discriminación, entorpecimiento, inequidad o desprotección dirigidas a infundir miedo o inducir la renuncia.',
    },
    {
      pregunta: '¿Dónde debo denunciar el acoso laboral en primera instancia?',
      respuesta: 'Ante el Comité de Convivencia Laboral de la empresa de forma reservada. Si no hay solución, se puede acudir al Inspector del Trabajo o Juez Laboral.',
    },
    {
      pregunta: '¿Qué pasa si el Comité de Convivencia no resuelve mi caso?',
      respuesta: 'Se radica una querella formal ante el Ministerio del Trabajo o se demanda la terminación con justa causa (despido indirecto) ante un juez laboral.',
    },
    {
      pregunta: '¿Puede el empleador tomar represalias por denunciar acoso?',
      respuesta: 'No. La Ley 1010 otorga una garantía de estabilidad de 6 meses posteriores a la queja para proteger al trabajador y a los testigos.',
    },

    // Contratos
    {
      pregunta: '¿Cuántos tipos de contrato de trabajo existen en Colombia?',
      respuesta: 'Los principales son a término indefinido, a término fijo, por obra o labor determinada, y accidental u ocasional.',
    },
    {
      pregunta: '¿Puedo firmar un contrato laboral verbal en Colombia?',
      respuesta: 'Sí. El contrato verbal tiene plena validez jurídica y por ley se entiende celebrado a término indefinido.',
    },
    {
      pregunta: '¿Qué es el periodo de prueba y cuánto puede durar?',
      respuesta: 'Etapa inicial para evaluar aptitudes. Debe estipularse por escrito y no puede exceder de 2 meses.',
    },
    {
      pregunta: '¿Mi contrato de prestación de servicios puede ser declarado laboral?',
      respuesta: 'Sí, bajo el principio de "primacía de la realidad sobre las formas" si se demuestra subordinación continuada, horario y prestación personal del servicio.',
    },

    // Tutelas
    {
      pregunta: '¿Cuándo procede la tutela laboral?',
      respuesta: 'Cuando se vulneran derechos fundamentales (mínimo vital, salud, maternidad, debido proceso) y existe la inminencia de un perjuicio irremediable.',
    },
    {
      pregunta: '¿Puede un trabajador tutelar a un empleador privado?',
      respuesta: 'Sí. Procede contra particulares en situaciones de subordinación o indefensión.',
    },
    {
      pregunta: '¿Cuánto demora el trámite de una tutela en Colombia?',
      respuesta: 'El juez constitucional tiene un término perentorio de máximo diez (10) días hábiles para emitir la sentencia.',
    },

    // Migratorio
    {
      pregunta: '¿Un venezolano con PPT tiene los mismos derechos laborales que un colombiano?',
      respuesta: 'Sí. El PPT concede autorización para laborar formalmente en igualdad de condiciones salariales, prestaciones y seguridad social.',
    },
    {
      pregunta: '¿Puedo demandar laboralmente si soy un trabajador extranjero irregular?',
      respuesta: 'Sí. La falta de visa o permiso no invalida el derecho al pago de salarios y prestaciones por el trabajo efectivamente ejecutado.',
    },

    // Para Empresas
    {
      pregunta: '¿Cuándo debo actualizar el Reglamento Interno de Trabajo (RIT)?',
      respuesta: 'Se debe actualizar cuando haya cambios legislativos sustanciales en jornadas, acoso laboral, teletrabajo o régimen disciplinario.',
    },
    {
      pregunta: '¿Cuáles son las sanciones del MINTRABAJO por incumplimientos laborales?',
      respuesta: 'Las multas administrativas pueden oscilar entre 1 y 5.000 salarios mínimos legales mensuales vigentes (SMMLV) según la falta.',
    },
  ]

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map((f) => ({
      '@type': 'Question',
      name: f.pregunta,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.respuesta,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          {/* Hero FAQ */}
          <section className="bg-gradient-to-br from-blue-dark via-blue-primary to-blue-medium text-white pt-32 pb-16 text-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              <Badge variant="default" className="bg-white/10 text-white backdrop-blur-sm border border-white/20">
                Centro de Respuestas Legales
              </Badge>
              <h1 className="font-display font-extrabold text-h1 md:text-hero text-white tracking-tight">
                Preguntas Frecuentes sobre Derecho Laboral en Colombia
              </h1>
              <p className="font-body text-body-lg text-blue-pale/90 max-w-2xl mx-auto">
                Encuentra respuestas claras y sustentadas a las inquietudes más comunes en materia de trabajo, pensiones y tutelas.
              </p>
            </div>
          </section>

          {/* Acordeón de FAQs */}
          <section className="py-16 md:py-24 bg-silver-light/30">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <FAQAcordeon faqs={allFaqs} />

              {/* No encuentras respuesta */}
              <div className="bg-white p-8 rounded-card border border-silver-medium shadow-card text-center space-y-4">
                <div className="w-12 h-12 bg-blue-pale text-blue-primary rounded-full flex items-center justify-center mx-auto">
                  <HelpCircle size={28} />
                </div>
                <h3 className="font-heading font-bold text-h3 text-text-primary">
                  ¿Tu pregunta no está aquí?
                </h3>
                <p className="font-body text-sm text-text-secondary max-w-md mx-auto">
                  Cada caso tiene particularidades jurídicas únicas. Escríbenos directamente y analizaremos tu situación sin costo.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/contacto">
                    <Button variant="primary">Pregúntanos directamente</Button>
                  </Link>
                  <a
                    href="https://wa.me/573000000000?text=Hola%2C%20tengo%20una%20consulta%20laboral"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" className="border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10">
                      <MessageCircle size={18} className="mr-2" /> Chatear por WhatsApp
                    </Button>
                  </a>
                </div>
              </div>

              {/* Disclaimer Legal */}
              <DisclaimerLegal>
                Las respuestas de esta página son de carácter estrictamente informativo y no constituyen dictamen ni asesoría jurídica formal. Para una orientación adaptada a tu caso concreto, consulta con los abogados de GIDO Abogados.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
