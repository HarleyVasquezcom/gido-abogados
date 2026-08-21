'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { servicios } from '@/lib/servicios'
import { Button } from '@/components/ui/Button'
import { Send, CheckCircle2 } from 'lucide-react'

const formSchema = z.object({
  nombre: z.string().min(2, 'Ingresa tu nombre completo'),
  email: z.string().email('Correo electrónico inválido'),
  telefono: z.string().min(7, 'Ingresa un teléfono válido'),
  areaServicio: z.string().min(1, 'Selecciona un área'),
  descripcion: z.string().min(10, 'Describe brevemente tu caso (mín. 10 caracteres)'),
  comoNosConocio: z.string().optional(),
  aceptaPolitica: z.boolean().refine((v) => v === true, 'Debes aceptar la política de privacidad'),
})

type FormData = z.infer<typeof formSchema>

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const resData = await response.json()

      if (response.ok && resData.success) {
        setSubmitted(true)
        toast.success('¡Consulta enviada con éxito! Nos pondremos en contacto en breve.')
        reset()
      } else {
        toast.error('Ocurrió un error al enviar el formulario. Intenta nuevamente.')
      }
    } catch {
      toast.error('Error de conexión. Inténtalo más tarde.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-card border border-silver-medium shadow-card text-center space-y-4">
        <div className="w-16 h-16 bg-blue-pale text-blue-primary rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 size={36} />
        </div>
        <h3 className="font-heading font-bold text-h3 text-text-primary">¡Consulta Recibida!</h3>
        <p className="font-body text-sm text-text-secondary">
          Gracias por comunicarte con GIDO Abogados. Un abogado especialista revisará tus datos y te contactará en menos de 24 horas hábiles.
        </p>
        <Button variant="secondary" onClick={() => setSubmitted(false)} className="mt-4">
          Enviar otra consulta
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-white p-6 md:p-8 rounded-card border border-silver-medium shadow-card space-y-6">
      <h3 className="font-heading font-bold text-h3 text-text-primary">
        Formulario de Consulta Gratuita
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block font-heading text-xs font-semibold uppercase text-text-primary mb-1">
            Nombre Completo *
          </label>
          <input
            {...register('nombre')}
            placeholder="Ej. Juan Pérez"
            className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary"
          />
          {errors.nombre && <p className="text-xs text-status-error mt-1">{errors.nombre.message}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-heading text-xs font-semibold uppercase text-text-primary mb-1">
              Correo Electrónico *
            </label>
            <input
              {...register('email')}
              type="email"
              placeholder="juan@ejemplo.com"
              className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary"
            />
            {errors.email && <p className="text-xs text-status-error mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block font-heading text-xs font-semibold uppercase text-text-primary mb-1">
              Teléfono / WhatsApp *
            </label>
            <input
              {...register('telefono')}
              placeholder="+57 300 000 0000"
              className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary"
            />
            {errors.telefono && <p className="text-xs text-status-error mt-1">{errors.telefono.message}</p>}
          </div>
        </div>

        <div>
          <label className="block font-heading text-xs font-semibold uppercase text-text-primary mb-1">
            Área de Consulta *
          </label>
          <select
            {...register('areaServicio')}
            className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary bg-white"
          >
            <option value="">Selecciona un área...</option>
            {servicios.map((s) => (
              <option key={s.slug} value={s.titulo}>
                {s.titulo}
              </option>
            ))}
            <option value="Orientacion General">No sé, necesito orientación general</option>
          </select>
          {errors.areaServicio && <p className="text-xs text-status-error mt-1">{errors.areaServicio.message}</p>}
        </div>

        <div>
          <label className="block font-heading text-xs font-semibold uppercase text-text-primary mb-1">
            Descripción de tu Caso *
          </label>
          <textarea
            {...register('descripcion')}
            rows={4}
            placeholder="Cuéntanos brevemente qué ocurrió, fechas importantes o dudas..."
            className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary"
          />
          {errors.descripcion && <p className="text-xs text-status-error mt-1">{errors.descripcion.message}</p>}
        </div>

        <div>
          <label className="block font-heading text-xs font-semibold uppercase text-text-primary mb-1">
            ¿Cómo nos conociste?
          </label>
          <select
            {...register('comoNosConocio')}
            className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary bg-white"
          >
            <option value="Google">Búsqueda en Google</option>
            <option value="Redes Sociales">Redes Sociales</option>
            <option value="Recomendacion">Recomendado por alguien</option>
            <option value="Otro">Otro medio</option>
          </select>
        </div>

        <div className="flex items-start space-x-2 pt-2">
          <input
            type="checkbox"
            id="aceptaPolitica"
            {...register('aceptaPolitica')}
            className="mt-1 shrink-0 rounded text-blue-primary focus:ring-blue-primary"
          />
          <label htmlFor="aceptaPolitica" className="font-body text-xs text-text-secondary leading-tight">
            Acepto el tratamiento de mis datos personales de acuerdo con la{' '}
            <Link href="/privacidad" className="text-blue-primary underline">
              Política de Privacidad
            </Link>{' '}
            y Habeas Data. *
          </label>
        </div>
        {errors.aceptaPolitica && <p className="text-xs text-status-error mt-1">{errors.aceptaPolitica.message}</p>}

        <Button type="submit" variant="primary" disabled={isSubmitting} className="w-full py-3.5 mt-2">
          {isSubmitting ? 'Enviando...' : 'Enviar Consulta Gratuita'} <Send size={18} className="ml-2" />
        </Button>
      </form>
    </div>
  )
}
