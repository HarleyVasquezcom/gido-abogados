import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { ServicioHero } from '@/components/servicios/ServicioHero'
import { CasosGrid } from '@/components/servicios/CasosGrid'
import { ProcesoServicio } from '@/components/servicios/ProcesoServicio'
import { FAQAcordeon } from '@/components/servicios/FAQAcordeon'
import { LegislacionAplicable } from '@/components/servicios/LegislacionAplicable'
import { CalculadoraLiquidacion } from '@/components/servicios/CalculadoraLiquidacion'
import { CTAFinal } from '@/components/home/CTAFinal'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'
import { Badge } from '@/components/ui/Badge'

export const metadata = {
  title: 'Abogado Despidos y Liquidaciones Laborales Colombia | GIDO Abogados',
  description: '¿Te despidieron injustamente o tu liquidación es incorrecta? GIDO Abogados verifica tu caso y reclama lo que te corresponde. Consulta gratuita.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/despidos-y-liquidaciones',
  },
}

export default function DespidosYLiquidacionesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Despidos y Liquidaciones',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría en terminación de contratos, liquidaciones y reclamación de indemnizaciones en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Despido Sin Justa Causa',
      descripcion: 'Reclamación de indemnizaciones legales máximas por despido injustificado según la ley colombiana.',
    },
    {
      titulo: 'Liquidación Incorrecta',
      descripcion: 'Auditoría detallada y reliquidación de cesantías, primas, vacaciones y recargos adeudados.',
    },
    {
      titulo: 'Retención de Cesantías',
      descripcion: 'Acciones judiciales y querellas para exigir la consignación y entrega de cesantías e intereses.',
    },
    {
      titulo: 'Despido Discriminatorio',
      descripcion: 'Defensa por fueros de salud, fuero de maternidad o fuero sindical vulnerados.',
    },
    {
      titulo: 'Contrato a Término Fijo',
      descripcion: 'Reclamación de salarios e indemnización por terminación anticipada de contratos a término fijo.',
    },
  ]

  const pasos = [
    {
      numero: '01',
      titulo: 'Revisión Inicial',
      descripcion: 'Auditamos tu carta de despido, contrato y nóminas sin costo.',
    },
    {
      numero: '02',
      titulo: 'Cálculo Exacto',
      descripcion: 'Establecemos los valores reales de tu liquidación e indemnización.',
    },
    {
      numero: '03',
      titulo: 'Reclamación / Conciliación',
      descripcion: 'Notificamos al empleador e intentamos un arreglo extrajudicial.',
    },
    {
      numero: '04',
      titulo: 'Demanda Laboral',
      descripcion: 'Representación en juicio si la empresa incumple con sus obligaciones.',
    },
    {
      numero: '05',
      titulo: 'Cobro Efectivo',
      descripcion: 'Acompañamiento hasta la recepción total de los dineros ordenados.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Cuánto tiempo tengo para reclamar mi liquidación?',
      respuesta: 'El término de prescripción es de 3 años contados a partir de la fecha de terminación del contrato de trabajo.',
    },
    {
      pregunta: '¿Puedo demandar aunque haya firmado paz y salvo?',
      respuesta: 'Sí, la firma de paz y salvo o liquidación no invalida los derechos irrenunciables si hubo valores mal calculados o no pagados.',
    },
    {
      pregunta: '¿Qué pasa si el empleador se niega a pagar?',
      respuesta: 'Se puede interponer una demanda ante la jurisdicción ordinaria laboral e invocar la sanción moratoria de un día de salario por cada día de retardo.',
    },
    {
      pregunta: '¿Cómo se calcula la indemnización para salario variable?',
      respuesta: 'Se calcula promediando los salarios devengados en el último año de servicios o en todo el tiempo laborado si fue inferior.',
    },
    {
      pregunta: '¿Qué es la sanción moratoria?',
      respuesta: 'Es el pago de un día de salario por cada día de mora en el pago de salarios y prestaciones al terminar el contrato (Art. 65 del CST).',
    },
  ]

  const normas = [
    {
      nombre: 'CST Artículo 62',
      detalle: 'Causales justificadas de terminación unilateral del contrato de trabajo.',
    },
    {
      nombre: 'CST Artículo 64',
      detalle: 'Tablas e indemnizaciones por terminación del contrato sin justa causa.',
    },
    {
      nombre: 'Ley 789 de 2002',
      detalle: 'Reforma al régimen de indemnizaciones y cálculo por antigüedad.',
    },
    {
      nombre: 'CST Artículos 249 a 254 y 186 a 192',
      detalle: 'Regulación sobre auxilio de cesantías, intereses, vacaciones y prima de servicios.',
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
            titulo="Despidos y Liquidaciones: Recibe lo que te Corresponde por Ley"
            subtitulo="Te ayudamos a verificar tu liquidación, reclamar indemnizaciones y defender tus derechos tras la terminación de tu contrato"
            breadcrumbActual="Despidos y Liquidaciones"
          />

          {/* Tipos de Terminación de Contrato */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Causales y Escenarios</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Tipos de Terminación de Contrato
                </h2>
                <p className="font-body text-text-secondary text-body">
                  Conoce la diferencia entre cada escenario y cómo afecta tu derecho a indemnización.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-silver-light rounded-card border border-silver-medium space-y-3">
                  <h3 className="font-heading font-bold text-h4 text-text-primary">Con Justa Causa</h3>
                  <p className="font-body text-sm text-text-secondary">
                    El empleador invoca causales graves contempladas en el Art. 62 del CST. No genera indemnización, pero **se deben pagar todas las prestaciones sociales y vacaciones acumuladas**.
                  </p>
                </div>
                <div className="p-6 bg-blue-pale/50 rounded-card border border-blue-primary/40 space-y-3">
                  <h3 className="font-heading font-bold text-h4 text-blue-dark">Sin Justa Causa</h3>
                  <p className="font-body text-sm text-text-primary">
                    Terminación arbitraria por parte de la empresa. Da derecho al **pago completo de la liquidación final más la indemnización legal por despido** (Art. 64 CST).
                  </p>
                </div>
                <div className="p-6 bg-silver-light rounded-card border border-silver-medium space-y-3">
                  <h3 className="font-heading font-bold text-h4 text-text-primary">Renuncia Voluntaria</h3>
                  <p className="font-body text-sm text-text-secondary">
                    El trabajador finaliza la relación laboral por decisión propia. Mantiene el **derecho a cobrar el 100% de sus prestaciones sociales y vacaciones**.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Tabla de Conceptos de Liquidación */}
          <section className="py-16 bg-silver-light/40">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Desglose Legal</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  ¿Qué incluye tu Liquidación Final?
                </h2>
              </div>

              <div className="overflow-x-auto bg-white rounded-card shadow-card border border-silver-medium">
                <table className="w-full text-left font-body text-sm">
                  <thead className="bg-blue-primary text-white font-heading">
                    <tr>
                      <th className="p-4 rounded-tl-card">Concepto</th>
                      <th className="p-4 rounded-tr-card">Descripción y Regla Legal</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-silver-medium text-text-primary">
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Prima de servicios</td>
                      <td className="p-4 text-text-secondary">Proporcional al semestre trabajado (15 días de salario por semestre).</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Cesantías</td>
                      <td className="p-4 text-text-secondary">Un mes de salario por cada año laborado o proporcional al tiempo de servicio.</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Intereses a las cesantías</td>
                      <td className="p-4 text-text-secondary">12% anual sobre el valor de las cesantías devengadas en el periodo.</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Vacaciones</td>
                      <td className="p-4 text-text-secondary">15 días hábiles remunerados por año laborado (o compensadas en dinero).</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Indemnización (si aplica)</td>
                      <td className="p-4 text-text-secondary">Monto tasado según la antigüedad y la modalidad de contrato (fijo o indefinido).</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-blue-dark">Salarios pendientes</td>
                      <td className="p-4 text-text-secondary">Días laborados del último periodo de nómina sin cancelar.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Calculadora Interactiva */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <CalculadoraLiquidacion />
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

          {/* Disclaimer Legal */}
          <section className="py-8 bg-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <DisclaimerLegal>
                Este contenido es informativo y no constituye asesoría jurídica. Los cálculos son orientativos. Para una evaluación precisa de tu caso, consulta con uno de nuestros abogados.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
