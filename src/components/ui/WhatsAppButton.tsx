'use client'

import React from 'react'
import { MessageCircle } from 'lucide-react'

export const WhatsAppButton: React.FC = () => {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573000000000'
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=Hola%2C%20necesito%20asesor%C3%ADa%20laboral%20con%20GIDO%20Abogados`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center space-x-2 bg-[#25D366] text-white px-4 py-3 rounded-full shadow-lg hover:bg-[#20ba57] transition-all hover:scale-105 group"
      aria-label="Chatea con nosotros por WhatsApp"
    >
      <MessageCircle size={24} className="fill-current" />
      <span className="font-heading font-semibold text-sm hidden sm:inline-block">
        Chatea con nosotros
      </span>
    </a>
  )
}
