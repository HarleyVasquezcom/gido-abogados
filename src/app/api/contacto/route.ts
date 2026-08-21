import { NextResponse } from 'next/server'
import { z } from 'zod'

const contactoSchema = z.object({
  nombre: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Correo electrónico inválido'),
  telefono: z.string().min(7, 'Ingresa un número telefónico válido'),
  areaServicio: z.string().min(1, 'Selecciona un área de consulta'),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  comoNosConocio: z.string().optional(),
  aceptaPolitica: z.boolean().refine((val) => val === true, 'Debes aceptar la política de privacidad'),
})

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const validatedData = contactoSchema.parse(body)

    const resendApiKey = process.env.RESEND_API_KEY
    const emailTo = process.env.EMAIL_TO || 'contacto@gidoabogados.vercel.app'
    const emailFrom = process.env.EMAIL_FROM || 'noreply@gidoabogados.vercel.app'

    if (resendApiKey && !resendApiKey.includes('[COMPLETAR]')) {
      const { Resend } = await import('resend')
      const resend = new Resend(resendApiKey)

      await resend.emails.send({
        from: emailFrom,
        to: emailTo,
        subject: `Nueva Consulta Web: ${validatedData.areaServicio} - ${validatedData.nombre}`,
        html: `
          <h2>Nueva Consulta Recibida</h2>
          <p><strong>Nombre:</strong> ${validatedData.nombre}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Teléfono / WhatsApp:</strong> ${validatedData.telefono}</p>
          <p><strong>Área de Servicio:</strong> ${validatedData.areaServicio}</p>
          <p><strong>Cómo nos conoció:</strong> ${validatedData.comoNosConocio || 'No especificado'}</p>
          <p><strong>Descripción del caso:</strong></p>
          <p>${validatedData.descripcion.replace(/\n/g, '<br/>')}</p>
        `,
      })
    } else {
      console.log('Mock email log:', validatedData)
    }

    return NextResponse.json({ success: true, message: 'Consulta recibida exitosamente' })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ success: false, issues: error.issues }, { status: 400 })
    }
    return NextResponse.json({ success: false, message: 'Error procesando la solicitud' }, { status: 500 })
  }
}
