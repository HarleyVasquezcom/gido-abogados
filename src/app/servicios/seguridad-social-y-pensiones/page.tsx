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
import { Card } from '@/components/ui/Card'
import { Shield, Landmark, UserCheck, Heart } from 'lucide-react'

export const metadata = {
  title: 'Abogado Pensiones y Seguridad Social Colombia | Colpensiones | GIDO Abogados',
  description: 'Expertos en pensión de vejez, invalidez y sobrevivientes. Reclamaciones ante Colpensiones y AFP. Corrección historia laboral — GIDO Abogados.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/seguridad-social-y-pensiones',
  },
}

export default function SeguridadSocialYPensionesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Seguridad Social y Pensiones',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría en pensión de vejez, invalidez y sobrevivientes. Reclamaciones ante Colpensiones y AFP en Colombia',
    areaServed: 'CO',
  }

  const tiposPension = [
    {
      titulo: 'Pensión de Vejez',
      descripcion: 'Requisitos de edad (57 años mujeres / 62 años hombres) y semanas cotizadas (1.300 semanas en Colpensiones vs capital en AFP).',
      icono: Shield,
    },
    {
      titulo: 'Pensión de Invalidez',
      descripcion: 'Otorgada por pérdida de capacidad laboral de origen común o laboral mayor o igual al 50% certificada por Junta de Calificación.',
      icono: UserCheck,
    },
    {
      titulo: 'Pensión de Sobrevivientes',
      descripcion: 'Protección económica para cónyuge, compañero(a) permanente e hijos beneficiarios del afiliado o pensionado fallecido.',
      icono: Heart,
    },
    {
      titulo: 'Indemnización Sustitutiva',
      descripcion: 'Devolución de saldos o devolución de aportes para quienes alcanzan la edad legal pero no logran las semanas requeridas.',
      icono: Landmark,
    },
  ]

  const casos = [
    {
      titulo: 'Negación de Pensión',
      descripcion: 'Recursos administrativos y demandas ordinarias laborales contra resoluciones desfavorables de Colpensiones o Fondos Privados.',
    },
    {
      titulo: 'Revisión y Reliquidación',
      descripcion: 'Reliquidación de mesadas pensionales mal calculadas con un Ingreso Base de Cotización (IBC) incorrecto.',
    },
    {
      titulo: 'Historia Laboral',
      descripcion: 'Corrección, inconsistencias y reconstrucción de semanas e semanas no reportadas en Colpensiones.',
    },
    {
      titulo: 'Traslado de Régimen',
      descripcion: 'Ineficacia de la afiliación para lograr el retorno de fondos privados (AFP) a Colpensiones.',
    },
    {
      titulo: 'Pensión de Invalidez',
      descripcion: 'Impugnación y recursos de apelación ante las Juntas Regionales y Nacional de Calificación de Invalidez.',
    },
    {
      titulo: 'Riesgos Laborales (ARL)',
      descripcion: 'Reclamaciones por accidentes de trabajo, enfermedades laborales e indemnizaciones por incapacidad permanente parcial.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Cuántas semanas necesito para pensionarme en Colombia?',
      respuesta: 'En el Régimen de Prima Media (Colpensiones) se requieren mínimo 1.300 semanas. En los fondos privados (RAIS) se requiere un capital suficiente para financiar la pensión o 1.150 semanas para garantía de pensión mínima.',
    },
    {
      pregunta: '¿Puedo pensionarme antes de los 62 (hombres) o 57 (mujeres) años?',
      respuesta: 'En el fondo privado (RAIS) sí es posible si el capital acumulado en la cuenta de ahorro individual permite financiar una pensión superior al 110% de un SMMLV.',
    },
    {
      pregunta: '¿Cómo corrijo mi historia laboral en Colpensiones?',
      respuesta: 'Se debe solicitar una auditoría formal aportando certificaciones laborales, planillas de pago de nómina, declaraciones de renta o libros contables del empleador.',
    },
    {
      pregunta: '¿Qué hago si me negaron la pensión de invalidez?',
      respuesta: 'Se debe interponer recurso de reposición/apelación y, de persistir la negativa, promover una demanda ordinaria laboral demostrando las semanas exigidas y la fecha de estructuración.',
    },
    {
      pregunta: '¿Puedo trasladarme de una AFP a Colpensiones si me faltan menos de 10 años para la edad de pensión?',
      respuesta: 'Por vía administrativa no; sin embargo, mediante una demanda judicial de "Ineficacia del Traslado" por falta de doble asesoría e información engañosa, es posible regresar a Colpensiones.',
    },
  ]

  const normas = [
    {
      nombre: 'Ley 100 de 1993',
      detalle: 'Crea el Sistema de Seguridad Social Integral y la estructura dual de pensiones en Colombia.',
    },
    {
      nombre: 'Ley 797 de 2003',
      detalle: 'Reforma las semanas de cotización, requisitos y regímenes pensionales.',
    },
    {
      nombre: 'Ley 860 de 2003',
      detalle: 'Requisitos para el derecho a la pensión de invalidez por riesgo común y profesional.',
    },
    {
      nombre: 'Acto Legislativo 01 de 2005',
      detalle: 'Modifica el artículo 48 de la Constitución Política eliminando regímenes especiales y mesada 14 para nuevas pensiones.',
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
            titulo="Seguridad Social y Pensiones: Tu Futuro Protegido"
            subtitulo="Asesoría experta en pensión de vejez, invalidez y sobrevivientes. Reclamaciones ante Colpensiones y fondos privados de pensiones"
            breadcrumbActual="Seguridad Social y Pensiones"
          />

          {/* Sistema Pensional Diagrama Explicativo */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Estructura Pensional</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  El Sistema Pensional Colombiano
                </h2>
                <p className="font-body text-text-secondary text-body">
                  Colombia cuenta con un sistema dual donde coexisten dos regímenes excluyentes.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* RPM */}
                <div className="p-8 bg-blue-pale/40 rounded-card border border-blue-primary/30 space-y-4">
                  <div className="inline-block px-3 py-1 bg-blue-primary text-white text-xs font-heading font-bold rounded-full uppercase">
                    Régimen de Prima Media (RPM)
                  </div>
                  <h3 className="font-display font-bold text-h3 text-blue-dark">Colpensiones</h3>
                  <ul className="space-y-2 font-body text-sm text-text-secondary list-disc list-inside">
                    <li>Administrado por el Estado (Colpensiones).</li>
                    <li>Requisito obligatorio: **1.300 semanas** cotizadas.</li>
                    <li>Edad: 57 años mujeres / 62 años hombres.</li>
                    <li>La pensión se calcula sobre el promedio de salarios de los últimos 10 años (IBL).</li>
                  </ul>
                </div>

                {/* RAIS */}
                <div className="p-8 bg-silver-light rounded-card border border-silver-medium space-y-4">
                  <div className="inline-block px-3 py-1 bg-text-muted text-white text-xs font-heading font-bold rounded-full uppercase">
                    Ahorro Individual (RAIS)
                  </div>
                  <h3 className="font-display font-bold text-h3 text-text-primary">AFP Privadas</h3>
                  <ul className="space-y-2 font-body text-sm text-text-secondary list-disc list-inside">
                    <li>Porvenir, Protección, Colfondos, Skandia.</li>
                    <li>Depende de la suma acumulada en la Cuenta de Ahorro Individual (CAI).</li>
                    <li>Garantía de pensión mínima con **1.150 semanas**.</li>
                    <li>Rendimientos financieros variables.</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Tipos de Pensión */}
          <section className="py-16 bg-silver-light/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Modalidades de Amparo</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Tipos de Pensión
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {tiposPension.map((item) => {
                  const Icon = item.icono
                  return (
                    <Card key={item.titulo} className="space-y-4 bg-white border-silver-medium">
                      <div className="w-12 h-12 bg-blue-pale text-blue-primary rounded-btn flex items-center justify-center">
                        <Icon size={26} />
                      </div>
                      <h3 className="font-heading font-semibold text-h4 text-text-primary">
                        {item.titulo}
                      </h3>
                      <p className="font-body text-sm text-text-secondary">
                        {item.descripcion}
                      </p>
                    </Card>
                  )
                })}
              </div>
            </div>
          </section>

          {/* Casos que Manejamos */}
          <CasosGrid casos={casos} />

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
