import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'

export const metadata = {
  title: 'Política de Privacidad y Tratamiento de Datos | GIDO Abogados',
  description: 'Política de privacidad y protección de datos personales de GIDO Abogados. Cumplimiento Ley Estatutaria 1581 de 2012 en Colombia.',
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/privacidad',
  },
}

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-grow pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="border-b border-silver-medium pb-6 space-y-2">
            <h1 className="font-display font-bold text-h1 text-text-primary">
              Política de Privacidad y Tratamiento de Datos Personales
            </h1>
            <p className="font-body text-sm text-text-muted">
              Última actualización: 15 de Agosto de 2024
            </p>
          </div>

          <article className="font-legal text-body text-text-primary leading-relaxed space-y-6">
            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">1. Identificación del Responsable</h2>
              <p>
                GIDO Abogados, firma domiciliada en Colombia, en cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013, pone a disposición de sus usuarios la presente Política de Tratamiento de Datos Personales para el sitio web gidoabogados.vercel.app.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">2. Marco Legal</h2>
              <p>
                Esta política se rige por la Constitución Política de Colombia (Artículo 15 - Habeas Data), la Ley Estatutaria 1581 de 2012, el Decreto 1377 de 2013 y demás normas que las modifiquen o complementen.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">3. Datos Personales Recolectados</h2>
              <p>
                A través del formulario de contacto y canales digitales, recolectamos datos como: Nombre completo, correo electrónico, número telefónico/WhatsApp, área de servicio de interés y descripción del caso jurídico enviado voluntariamente por el titular.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">4. Finalidades del Tratamiento</h2>
              <p>
                Los datos serán utilizados exclusivamente para: atender solicitudes de consulta legal, contactar al usuario para brindar orientación, enviar información sobre servicios jurídicos y gestionar la relación precontractual o contractual con el despacho.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">5. Derechos del Titular (Habeas Data)</h2>
              <p>
                El titular de los datos tiene derecho a: conocer, actualizar, rectificar y solicitar la supresión de sus datos personales, revocar la autorización otorgada y consultar de forma gratuita sus datos en nuestra base de datos.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">6. Procedimiento para Consultas y Reclamos</h2>
              <p>
                Para ejercer sus derechos, el titular puede enviar una comunicación escrita al correo electrónico de contacto: contacto@gidoabogados.com. Las consultas serán atendidas en un plazo máximo de 10 días hábiles y los reclamos en 15 días hábiles.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">7. Seguridad y Confidencialidad</h2>
              <p>
                GIDO Abogados implementa medidas de seguridad técnicas y organizativas (cifrado SSL/HTTPS, acceso restringido) para evitar la alteración, pérdida, consulta o acceso no autorizado a la información.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">8. Transferencia a Terceros</h2>
              <p>
                No vendemos ni comercializamos datos personales con terceros. Únicamente se transmite información a proveedores tecnológicos indispensables (servicios de email/servidores) bajo estrictas cláusulas de confidencialidad.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-heading font-bold text-h3 text-blue-dark">9. Vigencia</h2>
              <p>
                Las bases de datos tendrán una vigencia equivalente al tiempo en que se mantengan las finalidades del tratamiento o el periodo exigido por disposiciones legales aplicables.
              </p>
            </section>
          </article>

          <DisclaimerLegal className="mt-8">
            GIDO Abogados da cumplimiento a la Ley Estatutaria 1581 de 2012 y al Decreto 1377 de 2013 sobre Protección de Datos Personales en Colombia.
          </DisclaimerLegal>
        </div>
      </main>
      <Footer />
    </div>
  )
}
