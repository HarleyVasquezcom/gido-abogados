import React from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { ContactForm } from '@/components/contacto/ContactForm'
import { FAQAcordeon } from '@/components/servicios/FAQAcordeon'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/Badge'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'

export const metadata = {
  title: 'Contacto | GIDO Abogados — Consulta Gratuita',
  description: 'Agenda tu consulta gratuita con GIDO Abogados. Formulario de contacto, WhatsApp, teléfono y ubicación. Atención personalizada en Colombia.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/contacto',
  },
}

export default function ContactoPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'GIDO Abogados',
    telephone: '+57 (601) 123 4567',
    email: 'contacto@gidoabogados.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bogotá D.C., Colombia',
      addressLocality: 'Bogotá',
      addressCountry: 'CO',
    },
    openingHours: 'Mo-Fr 08:00-18:00',
  }

  const miniFaqs = [
    {
      pregunta: '¿La primera consulta es realmente gratuita?',
      respuesta: 'Sí. Evaluamos de manera confidencial los hechos y la documentación básica de tu caso sin costo inicial.',
    },
    {
      pregunta: '¿En cuánto tiempo se pondrán en contacto conmigo?',
      respuesta: 'Un abogado del área especializada correspondiente responderá a tu solicitud en menos de 24 horas hábiles.',
    },
    {
      pregunta: '¿La atención es presencial o virtual?',
      respuesta: 'Ofrecemos ambas modalidades. Atendemos consultas virtuales para todo el territorio colombiano y presenciales en nuestra sede principal.',
    },
  ]

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573000000000'

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          {/* Hero Contacto */}
          <section className="bg-gradient-to-br from-blue-dark via-blue-primary to-blue-medium text-white pt-32 pb-16 text-center">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
              <Badge variant="default" className="bg-white/10 text-white backdrop-blur-sm border border-white/20">
                Atención Inmediata
              </Badge>
              <h1 className="font-display font-extrabold text-h1 md:text-hero text-white tracking-tight">
                Contáctanos — Primera Consulta Gratuita
              </h1>
              <p className="font-body text-body-lg text-blue-pale/90 max-w-2xl mx-auto">
                Cuéntanos tu caso y un abogado especializado te contactará en menos de 24 horas hábiles.
              </p>
            </div>
          </section>

          {/* Formulario + Datos Contacto (2 columnas) */}
          <section className="py-16 md:py-24 bg-silver-light/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Formulario */}
                <div className="lg:col-span-7">
                  <ContactForm />
                </div>

                {/* Datos de contacto */}
                <div className="lg:col-span-5 space-y-8">
                  <div className="bg-white p-6 md:p-8 rounded-card border border-silver-medium shadow-card space-y-6">
                    <h3 className="font-heading font-bold text-h3 text-text-primary">
                      Información de Contacto
                    </h3>

                    <ul className="space-y-4 font-body text-sm text-text-primary">
                      <li className="flex items-start space-x-3">
                        <Phone size={20} className="text-blue-primary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-heading text-xs font-semibold uppercase text-text-muted">Teléfono Fijo:</strong>
                          <span>+57 (601) 123 4567</span>
                        </div>
                      </li>

                      <li className="flex items-start space-x-3">
                        <MessageCircle size={20} className="text-[#25D366] shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-heading text-xs font-semibold uppercase text-text-muted">WhatsApp Directo:</strong>
                          <a
                            href={`https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-primary font-semibold hover:underline"
                          >
                            +57 (300) 000 0000 — Chatear ahora
                          </a>
                        </div>
                      </li>

                      <li className="flex items-start space-x-3">
                        <Mail size={20} className="text-blue-primary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-heading text-xs font-semibold uppercase text-text-muted">Correo Electrónico:</strong>
                          <span>contacto@gidoabogados.com</span>
                        </div>
                      </li>

                      <li className="flex items-start space-x-3">
                        <MapPin size={20} className="text-blue-primary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-heading text-xs font-semibold uppercase text-text-muted">Dirección Principal:</strong>
                          <span>Bogotá D.C., Colombia (Atención en todo el país)</span>
                        </div>
                      </li>

                      <li className="flex items-start space-x-3">
                        <Clock size={20} className="text-blue-primary shrink-0 mt-0.5" />
                        <div>
                          <strong className="block font-heading text-xs font-semibold uppercase text-text-muted">Horario de Atención:</strong>
                          <span>Lunes a Viernes: 8:00 AM – 6:00 PM</span>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Mapa Embed / Fallback */}
                  <div className="bg-white rounded-card overflow-hidden shadow-card border border-silver-medium h-64 relative flex items-center justify-center bg-silver-light">
                    <iframe
                      title="Ubicación de GIDO Abogados"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.786523910541!2d-74.06000000000002!3d4.650000000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9a3b00000001%3A0x0!2zQm9nb3TDoSwgQ29sb21iaWE!5e0!3m2!1ses!2sco!4v1600000000000!5m2!1ses!2sco"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mini FAQ */}
          <section className="py-12 bg-white">
            <FAQAcordeon faqs={miniFaqs} />
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}
