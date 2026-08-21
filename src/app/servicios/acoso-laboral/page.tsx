import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { ServicioHero } from '@/components/servicios/ServicioHero'
import { CasosGrid } from '@/components/servicios/CasosGrid'
import { ProcesoServicio } from '@/components/servicios/ProcesoServicio'
import { FAQAcordeon } from '@/components/servicios/FAQAcordeon'
import { LegislacionAplicable } from '@/components/servicios/LegislacionAplicable'
import { ChecklistAcosoLaboral } from '@/components/servicios/ChecklistAcosoLaboral'
import { CTAFinal } from '@/components/home/CTAFinal'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'
import { Badge } from '@/components/ui/Badge'

export const metadata = {
  title: 'Abogado Acoso Laboral Colombia | Ley 1010 de 2006 | GIDO Abogados',
  description: '¿Sufres acoso laboral? GIDO Abogados te asesora bajo la Ley 1010 de 2006. Denuncia, comité de convivencia, demanda laboral. Consulta confidencial.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/servicios/acoso-laboral',
  },
}

export default function AcosoLaboralPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Acoso Laboral',
    provider: {
      '@type': 'LegalService',
      name: 'GIDO Abogados',
    },
    description: 'Asesoría y representación en casos de acoso laboral bajo la Ley 1010 de 2006 en Colombia',
    areaServed: 'CO',
  }

  const casos = [
    {
      titulo: 'Víctimas de Acoso',
      descripcion: 'Representación integral y acompañamiento humano ante el Comité de Convivencia, MINTRABAJO y Juez Laboral.',
    },
    {
      titulo: 'Renuncia por Acoso',
      descripcion: 'Reclamación de indemnización por despido indirecto cuando las conductas hostiles obligan a dimitir.',
    },
    {
      titulo: 'Defensa de Acusados',
      descripcion: 'Asesoría jurídica y defensa técnica ante denuncias de acoso infundadas o malintencionadas.',
    },
    {
      titulo: 'Comités de Convivencia',
      descripcion: 'Capacitación, estructuración y acompañamiento metodológico para comités empresariales.',
    },
    {
      titulo: 'Políticas Preventivas',
      descripcion: 'Elaboración e implementación de protocolos antiacoso y reglamentos internos de trabajo.',
    },
  ]

  const rutaLegal = [
    {
      numero: '01',
      titulo: 'Documentación',
      descripcion: 'Recolección rigurosa y reservada de pruebas, e-mails, testigos y registros.',
    },
    {
      numero: '02',
      titulo: 'Comité de Convivencia',
      descripcion: 'Presentación formal de queja interna reservada (Res. 652/2012).',
    },
    {
      numero: '03',
      titulo: 'MINTRABAJO',
      descripcion: 'Denuncia ante el Inspector del Trabajo si el comité no actúa o persiste la conducta.',
    },
    {
      numero: '04',
      titulo: 'Juez Laboral',
      descripcion: 'Demanda ordinaria laboral solicitando resarcimiento o terminación justificada.',
    },
    {
      numero: '05',
      titulo: 'Sanciones',
      descripcion: 'Aplicación de multas al acosador y cobro de indemnizaciones especiales.',
    },
  ]

  const faqs = [
    {
      pregunta: '¿Dónde debo denunciar el acoso laboral en primera instancia?',
      respuesta: 'La norma establece que debe acudirse inicialmente de manera confidencial ante el Comité de Convivencia Laboral de la empresa o entidad pública.',
    },
    {
      pregunta: '¿Cuánto tiempo tengo para interponer la queja?',
      respuesta: 'Las acciones derivadas de la Ley 1010 de 2006 caducan en seis (6) meses posteriores a la fecha en que hayan ocurrido las conductas de acoso.',
    },
    {
      pregunta: '¿Qué sanciones puede recibir la persona acosadora?',
      respuesta: 'Multas entre 2 y 10 salarios mínimos legales mensuales, terminación del contrato con justa causa para el acosador y sanción disciplinaria si es servidor público.',
    },
    {
      pregunta: '¿Puedo renunciar y demandar por acoso laboral?',
      respuesta: 'Sí. Se configura un "despido indirecto" o autodespido con justa causa imputable al empleador, dando derecho a la indemnización del Art. 64 del CST.',
    },
    {
      pregunta: '¿La empresa puede tomar represalias por denunciar acoso?',
      respuesta: 'No. La Ley 1010 establece una garantía de no represalia (garantía de estabilidad) por 6 meses a favor del quejoso y testigos.',
    },
  ]

  const normas = [
    {
      nombre: 'Ley 1010 de 2006',
      detalle: 'Mecanismos para prevenir, corregir y sancionar el acoso laboral y otros hostigamientos.',
    },
    {
      nombre: 'Resolución 652 de 2012 (MINTRABAJO)',
      detalle: 'Conformación y funcionamiento del Comité de Convivencia Laboral en entidades públicas y privadas.',
    },
    {
      nombre: 'Resolución 1356 de 2012',
      detalle: 'Modificaciones sobre reuniones y periodicidad del Comité de Convivencia Laboral.',
    },
    {
      nombre: 'CST Artículo 62',
      detalle: 'Causal de terminación del contrato por parte del trabajador debido a actos del empleador que atenten contra la dignidad.',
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
            titulo="Acoso Laboral: Defendemos tu Dignidad y tu Empleo"
            subtitulo="Asesoría integral bajo la Ley 1010 de 2006. Acompañamiento reservado y empático desde la denuncia hasta la resolución del caso"
            breadcrumbActual="Acoso Laboral"
          />

          {/* Definición según Ley 1010 */}
          <section className="py-16 bg-white border-b border-silver-light">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
              <div className="text-center space-y-3">
                <Badge variant="default">Protección de la Dignidad</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  ¿Qué es el Acoso Laboral según la Ley 1010 de 2006?
                </h2>
              </div>
              <div className="space-y-4 font-body text-text-secondary text-body leading-relaxed">
                <p>
                  El acoso laboral se define como toda conducta persistente y demostrable ejercida sobre un empleado por parte de un empleador, jefe inmediato, compañero o subalterno, encaminada a infundir miedo, intimidación, terror y angustia, o a inducir la renuncia del trabajador.
                </p>
                <p>
                  La ley reconoce 6 modalidades principales: **maltrato laboral**, **persecución laboral**, **discriminación**, **entorpecimiento**, **inequidad** y **desprotección laboral**. Entendemos lo delicado de estas situaciones y brindamos un entorno seguro y altamente profesional.
                </p>
              </div>
            </div>
          </section>

          {/* Checklist interactivo */}
          <section className="py-16 bg-silver-light/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ChecklistAcosoLaboral />
            </div>
          </section>

          {/* Ruta Legal */}
          <ProcesoServicio pasos={rutaLegal} />

          {/* Casos que manejamos */}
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
