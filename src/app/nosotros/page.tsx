import React from 'react'
import Image from 'next/image'

import { Navbar } from '@/components/layout/Navbar'
import { StatsBar } from '@/components/home/StatsBar'
import { CTAFinal } from '@/components/home/CTAFinal'
import { Footer } from '@/components/layout/Footer'
import { Badge } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { ShieldCheck, Scale, Users, Award, CheckCircle2 } from 'lucide-react'

export const metadata = {
  title: 'Nosotros | Firma de Abogados Laborales en Colombia | GIDO Abogados',
  description: 'Conoce la historia, equipo y valores de GIDO Abogados. Firma especializada en derecho laboral con más de 15 años de experiencia y 500+ casos resueltos.',
  alternates: {
    canonical: 'https://gidoabogados.vercel.app/nosotros',
  },
}

export default function NosotrosPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: 'GIDO Abogados',
    foundingDate: '2009',
    numberOfEmployees: '15',
    description: 'Firma de abogados especializada en derecho laboral y 13 áreas de práctica en Colombia',
  }

  const equipo = [
    {
      nombre: 'Dr. Gabriel Isidro Ortiz',
      cargo: 'Socio Fundador & Director Jurídico',
      especialidad: 'Derecho Laboral Colectivo y Casación',
      bio: 'Abogado de la Universidad Nacional con Maestría en Derecho del Trabajo. Más de 18 años liderando litigios complejos y negociaciones colectivas.',
      imagen: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80',
    },
    {
      nombre: 'Dra. Diana Marcela Gómez',
      cargo: 'Socia — Área Penal Laboral & SST',
      especialidad: 'Responsabilidad Civil y Derecho Penal Laboral',
      bio: 'Especialista en Derecho Penal y Riesgos Laborales. Experta en defensa de culpa patronal (Art. 216 CST) y seguridad social.',
      imagen: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
    },
    {
      nombre: 'Dr. Óscar Eduardo Restrepo',
      cargo: 'Director de Consultoría Empresarial HR',
      especialidad: 'Derecho Administrativo Laboral y Auditorías',
      bio: 'Exinspector del Ministerio del Trabajo con amplia experiencia en la estructuración preventiva de departamentos de gestión humana.',
      imagen: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',
    },
    {
      nombre: 'Dra. Sofia Elena Rodríguez',
      cargo: 'Líder de Litigios e Impugnaciones',
      especialidad: 'Tutelas y Estabilidad Laboral Reforzada',
      bio: 'Litigante apasionada por la protección constitucional de derechos fundamentales y representación de trabajadores vulnerables.',
      imagen: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80',
    },
  ]

  const pilares = [
    {
      titulo: 'Enfoque Multidisciplinar',
      descripcion: 'Combinamos 13 áreas de práctica integradas para abordar cada caso desde todas sus perspectivas legales.',
      icono: ShieldCheck,
    },
    {
      titulo: 'Rigor y Litigio Complejo',
      descripcion: 'Profundo estudio dogmático y probatorio para la defensa en tribunales y altas cortes.',
      icono: Scale,
    },
    {
      titulo: 'Acompañamiento Cercano',
      descripcion: 'Atención personalizada y comunicación transparente durante todo el desarrollo del proceso.',
      icono: Users,
    },
    {
      titulo: 'Compromiso Ético',
      descripcion: 'Lealtad procesal y honradez con nuestros clientes como estándar en cada actuación.',
      icono: Award,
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
          <section className="bg-gradient-to-br from-blue-dark via-blue-primary to-blue-medium text-white pt-32 pb-20 md:pt-40 md:pb-24 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
              <Badge variant="default" className="bg-white/10 text-white backdrop-blur-sm border border-white/20">
                Firma de Abogados en Colombia
              </Badge>
              <h1 className="font-display font-extrabold text-h1 md:text-hero text-white tracking-tight">
                GIDO Abogados: Autoridad y Compromiso Laboral
              </h1>
              <p className="font-body text-body-lg text-blue-pale/90 max-w-3xl mx-auto leading-relaxed">
                Más de 15 años protegiendo los derechos de trabajadores y brindando soluciones jurídicas preventivas a empresas en Colombia.
              </p>
            </div>
          </section>

          {/* Nuestra Historia */}
          <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <Badge variant="default">Nuestra Trayectoria</Badge>
                  <h2 className="font-display font-bold text-h2 text-text-primary">
                    Especialistas en la Defensa de las Relaciones de Trabajo
                  </h2>
                  <p className="font-body text-text-secondary text-body leading-relaxed">
                    GIDO Abogados nació con la convicción de ofrecer un ejercicio del derecho laboral de alta gama en Colombia. Nos hemos consolidado como una firma de referencia que combina la calidez humana con el rigor técnico necesario para abordar conflictos de alta complejidad.
                  </p>
                  <p className="font-body text-text-secondary text-body leading-relaxed">
                    A través de nuestras 13 áreas de especialidad, asesoramos a trabajadores en la restitución de sus derechos e indemnizaciones, e integramos consultoría estratégica para que las empresas operen bajo estándares de cumplimiento estricto.
                  </p>
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center space-x-2 text-sm font-heading font-semibold text-text-primary">
                      <CheckCircle2 size={18} className="text-blue-primary" />
                      <span>Más de 500 casos resueltos con éxito en todo el país</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm font-heading font-semibold text-text-primary">
                      <CheckCircle2 size={18} className="text-blue-primary" />
                      <span>Atención integral en las 13 áreas del derecho del trabajo</span>
                    </div>
                  </div>
                </div>

                <div className="relative h-[400px] rounded-card overflow-hidden shadow-card border border-silver-medium">
                  <Image
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80"
                    alt="Oficinas de GIDO Abogados Colombia"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Stats Bar */}
          <StatsBar />

          {/* Nuestro Equipo */}
          <section className="py-16 md:py-24 bg-silver-light/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Equipo Profesional</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  Nuestros Socios y Abogados
                </h2>
                <p className="font-body text-text-secondary text-body">
                  Un equipo multidisciplinario altamente calificado dedicado exclusivamente al derecho del trabajo.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {equipo.map((miembro, idx) => (
                  <Card key={idx} className="p-0 overflow-hidden space-y-0 border-silver-medium bg-white group">
                    <div className="relative h-64 w-full overflow-hidden">
                      <Image
                        src={miembro.imagen}
                        alt={miembro.nombre}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6 space-y-2">
                      <h3 className="font-heading font-bold text-lg text-text-primary">{miembro.nombre}</h3>
                      <p className="font-heading text-xs font-semibold text-blue-primary">{miembro.cargo}</p>
                      <p className="font-body text-xs text-text-muted italic">{miembro.especialidad}</p>
                      <p className="font-body text-xs text-text-secondary pt-2 line-clamp-3 leading-relaxed">
                        {miembro.bio}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Pilares */}
          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-3xl mx-auto space-y-4">
                <Badge variant="default">Diferenciadores</Badge>
                <h2 className="font-display font-bold text-h2 text-text-primary">
                  ¿Por qué confiar en GIDO Abogados?
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {pilares.map((pilar, idx) => {
                  const Icon = pilar.icono
                  return (
                    <Card key={idx} className="space-y-3 bg-white border-silver-medium">
                      <div className="w-12 h-12 bg-blue-pale text-blue-primary rounded-btn flex items-center justify-center">
                        <Icon size={26} />
                      </div>
                      <h3 className="font-heading font-semibold text-h4 text-text-primary">{pilar.titulo}</h3>
                      <p className="font-body text-sm text-text-secondary">{pilar.descripcion}</p>
                    </Card>
                  )
                })}
              </div>
            </div>
          </section>

          <CTAFinal />
        </main>
        <Footer />
      </div>
    </>
  )
}
