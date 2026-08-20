import React from 'react'
import Link from 'next/link'
import { DisclaimerLegal } from '@/components/ui/DisclaimerLegal'

export const Footer: React.FC = () => {
  return (
    <footer className="bg-text-primary text-white pt-16 pb-8 border-t border-silver-dark/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-silver-dark/20">
          {/* Columna 1: Branding & Descripción */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-primary text-white font-display font-extrabold text-xl rounded-btn">
                G
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl text-white tracking-tight leading-none">
                  GIDO
                </span>
                <span className="font-heading text-xs font-semibold text-blue-light tracking-widest uppercase">
                  Abogados
                </span>
              </div>
            </Link>
            <p className="font-body text-sm text-silver-dark max-w-sm">
              Firma de abogados líder en Derecho Laboral y áreas conexas en Colombia. Compromiso, rigor jurídico y soluciones integrales.
            </p>
            <div className="pt-2 flex items-center space-x-4 text-silver-dark">
              {/* Redes Sociales */}
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-light transition-colors" aria-label="LinkedIn">
                LinkedIn
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-light transition-colors" aria-label="Instagram">
                Instagram
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-light transition-colors" aria-label="Facebook">
                Facebook
              </a>
              <a href="https://wa.me/573000000000" target="_blank" rel="noopener noreferrer" className="hover:text-blue-light transition-colors" aria-label="WhatsApp">
                WhatsApp
              </a>
            </div>
          </div>

          {/* Columna 2: Servicios */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm text-silver-dark">
              <li>
                <Link href="/servicios/derecho-laboral-individual" className="hover:text-white transition-colors">
                  Laboral Individual
                </Link>
              </li>
              <li>
                <Link href="/servicios/derecho-penal-laboral" className="hover:text-white transition-colors">
                  Penal Laboral
                </Link>
              </li>
              <li>
                <Link href="/servicios/responsabilidad-civil-empleador" className="hover:text-white transition-colors">
                  Responsabilidad Civil
                </Link>
              </li>
              <li>
                <Link href="/servicios/tutelas-derechos-fundamentales-laborales" className="hover:text-white transition-colors">
                  Tutelas Laborales
                </Link>
              </li>
              <li>
                <Link href="/servicios" className="text-blue-light hover:underline font-medium">
                  Ver todos (13) →
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Empresa & Legal */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">Empresa & Legal</h3>
            <ul className="space-y-2 text-sm text-silver-dark">
              <li>
                <Link href="/nosotros" className="hover:text-white transition-colors">
                  Nosotros
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog & Recursos
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Preguntas Frecuentes
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-white transition-colors">
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-white transition-colors">
                  Términos de Servicio
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto */}
          <div>
            <h3 className="font-heading font-semibold text-base text-white mb-4">Contacto</h3>
            <ul className="space-y-2 text-sm text-silver-dark">
              <li>Bogotá D.C., Colombia</li>
              <li>contacto@gidoabogados.com</li>
              <li>+57 (601) 123 4567</li>
              <li className="pt-2 text-xs text-text-muted">
                Horario: Lunes a Viernes 8:00 AM - 6:00 PM
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar con Disclaimer Legal */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <DisclaimerLegal className="text-silver-dark border-silver-dark/40 max-w-2xl">
            Este contenido es informativo y no constituye asesoría jurídica. GIDO Abogados © {new Date().getFullYear()}
          </DisclaimerLegal>
          <div className="text-xs text-silver-dark font-body">
            Todos los derechos reservados.
          </div>
        </div>
      </div>
    </footer>
  )
}
