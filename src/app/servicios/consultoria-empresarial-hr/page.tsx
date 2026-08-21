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
import { CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Consultoría Empresarial HR Colombia | Asesoría Laboral Empresas | GIDO Abogados',
  description: 'Asesoría jurídica laboral preventiva para empresas y departamentos de gestión humana en Colombia. Auditoría, reglamentos, SG-SST — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/consultoria-empresarial-hr',
  },
}

export default function ConsultoriaEmpresarialHRPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Consultoría Empresarial HR',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría jurídica laboral preventiva para departamentos de recursos humanos y empresas en Colombia',
    areaServed: 'CO',
  }

  const checklistAudit = [
    'Auditoría y diagnóstico de contratos de trabajo y otrosí vigentes.',
    'Revisión y actualización del Reglamento Interno de Trabajo (RIT).',
    'Estructuración de procesos disciplinarios y llamados de atención.',
    'Revisión de planillas de seguridad social, ARL y parafiscales.',
    'Verificación de actas y funcionamiento del Comité de Convivencia Laboral.',
    'Cumplimiento de estándares mínimos del SG-SST (Res. 0312 de 2019).',
  ]

  const casos = [
    {
      titulo: 'Auditoría Laboral Preventiva',
      descripcion: 'Evaluación de riesgos y detección de inconsistencias antes de visitas de inspección de MINTRABAJO o demandas.',
    },
    {
      titulo: 'Reglamento Interno (RIT)',
      descripcion: 'Actualización e implementación de reglamentos internos ajustados a las últimas reformas legales.',
    },
    {
      titulo: 'Procesos Disciplinarios',
      descripcion: 'Acompañamiento en descargos y sanciones para evitar demandas por fallas en el debido proceso.',
    },
    {
      titulo: 'Reestructuración y Despidos',
      descripcion: 'Asesoría en planes de retiro voluntario, negociaciones y terminación masiva o individual de contratos.',
    },
    {
      titulo: 'Atención a MINTRABAJO y UGPP',
      descripcion: 'Respuesta técnica a requerimientos, inspecciones y requerimientos de la UGPP.',
    },
    {
      titulo: 'Capacitación al Equipo HR',
      descripcion: 'Talleres prácticos en acoso laboral, fueros de salud, manejo de incapacidades y jornada laboral.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Por qué mi empresa necesita una consultoría laboral preventiva?',
      respuesta: 'Prevenir un litigio laboral cuesta una fracción de lo que representa una demanda o una sanción de MINTRABAJO/UGPP. Un error formal en un despido puede costar años de salarios caídos.',
    },
    {
      pregunta: '¿Qué es el RIT y por qué es obligatorio?',
      respuesta: 'El Reglamento Interno de Trabajo es la norma de conducta obligatoria para empresas con más de 5 empleados en comercio o más de 10 en industria. Regula horarios, sanciones y permisos.',
    },
    {
      pregunta: '¿Cómo nos defiende GIDO frente a requerimientos de la UGPP?',
      respuesta: 'Auditamos las planillas PILA, corregimos el Ingreso Base de Cotización (IBC) y presentamos objeciones jurídicas para evitar cobros de omisiones e inexactitudes.',
    },
    {
      pregunta: '¿Qué incluye la iguala mensual empresarial?',
      respuesta: 'Disponibilidad prioritaria de abogados, consultas ilimitadas de gestión humana, revisión de contratos, redacción de cartas disciplinarias y acompañamiento constante.',
    },
  ]

  const normas = [
    {
      nombre: 'CST Artículos 104 a 125',
      detalle: 'Normatividad sobre elaboración, aprobación y publicación del Reglamento Interno de Trabajo.',
    },
    {
      nombre: 'Resolución 0312 de 2019',
      detalle: 'Estándares Mínimos del Sistema de Gestión de Seguridad y Salud en el Trabajo (SG-SST).',
    },
    {
      nombre: 'Ley 1607 de 2012 / UGPP',
      detalle: 'Normas de fiscalización y sanción en el pago de aportes a la seguridad social y parafiscales.',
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
            titulo="Consultoría Empresarial HR: Asesoría Jurídica Preventiva"
            subtitulo="Acompañamiento integral a empresas y departamentos de gestión humana para blindar las relaciones laborales y evitar litigios o sanciones"
            breadcrumbActual="Consultoría Empresarial HR"
          />

          {/* Checklist Diagnóstico */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="text-center space-y-3">
                <Badge variant="default">Diagnóstico Preventivo</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  ¿Su empresa está blindada jurídicamente?
                </h2>
              </div>
              <div className="bg-silver-light/60 p-6 md:p-8 rounded-card border border-silver-medium space-y-4">
                {checklistAudit.map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-sm font-body text-text-primary">
                    <CheckCircle2 size={20} className="shrink-0 text-blue-primary mt-0.5" />
                    <span>{item}</span>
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
                Este contenido es informativo y no constituye asesoría jurídica. Para orientación específica sobre su empresa, consulte con nuestros abogados.
              </DisclaimerLegal>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
