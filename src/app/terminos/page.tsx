import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'

export const metadata = {
  title: 'Términos y Condiciones | GIDO Abogados',
  description: 'Términos y condiciones de uso del sitio web de GIDO Abogados.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/terminos',
  },
}

export default function TerminosPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-silver-medium pb-6 space-y-2">
            <h1 className="font-display font-bold text-h1 text-text-primary">
              Términos y Condiciones de Uso
            </h1>
            <p className="font-body text-sm text-text-muted">
              Última actualización: 15 de Agosto de 2024
            </p>
          </div>

          <article className="font-legal text-body text-text-primary leading-relaxed space-y-6">
            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">1. Aceptación de los Términos</h2>
              <p>
                El acceso y uso del sitio web gidoabogados.vercel.app atribuye la condición de usuario e implica la aceptación plena de todos los términos y condiciones aquí descritos. Si no está de acuerdo con alguno de ellos, debe abstenerse de utilizar este portal.
              </p>
            </section>

            <section className="space-y-2 bg-blue-pale/30 p-6 rounded-card border border-blue-primary/30">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">2. Naturaleza Informativa del Contenido</h2>
              <p className="font-semibold text-text-primary">
                Importante: Todo el contenido publicado en este sitio web tiene carácter meramente informativo y pedagógico. NO constituye asesoría, dictamen ni concepto jurídico formal.
              </p>
              <p className="text-sm pt-2">
                La navegación en este portal o el envío de consultas por el formulario de contacto NO establece una relación profesional abogado-cliente entre GIDO Abogados y el usuario. La contratación formal requiere acuerdo previo y suscripción de propuesta de servicios.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">3. Propiedad Intelectual</h2>
              <p>
                Todos los contenidos, diseños, logotipos, textos, marcas, código fuente e imágenes presentes en este sitio son propiedad exclusiva de GIDO Abogados o cuentan con licencias de uso. Queda prohibida su reproducción parcial o total sin autorización previa y por escrito.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">4. Uso Aceptable del Portal</h2>
              <p>
                El usuario se compromete a hacer un uso adecuado de los contenidos y servicios del portal, absteniéndose de realizar actividades ilícitas, introducir virus informáticos o enviar spam a través de los formularios de contacto.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">5. Limitación de Responsabilidad</h2>
              <p>
                GIDO Abogados no se hace responsable por las decisiones tomadas por el usuario con base en la información informativa del sitio, ni por interrupciones temporales de la disponibilidad del sitio web por mantenimiento o fallas técnicas ajenas.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">6. Legislación Aplicable y Jurisdicción</h2>
              <p>
                Estos términos se rigen e interpretan según las leyes de la República de Colombia. Cualquier controversia será sometida ante los jueces competentes de la ciudad de Bogotá D.C.
              </p>
            </section>
          </article>

          <DisclaimerLegal className="mt-8">
            Este texto define los términos generales de uso del portal web de GIDO Abogados en Colombia.
          </DisclaimerLegal>
        </div>
      </main>
      <Footer />
    </div>
  )
}
