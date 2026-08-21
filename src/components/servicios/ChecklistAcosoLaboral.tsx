'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { CheckSquare, Square, AlertCircle } from 'lucide-react'

export const ChecklistAcosoLaboral: React.FC = () => {
  const preguntas = [
    '¿Tu superior o compañeros te humillan o descalifican públicamente?',
    '¿Te asignan tareas imposibles, irrealizables o te despojan de tus funciones habituales?',
    '¿Recibes amenazas constantes o veladas sobre la pérdida de tu empleo?',
    '¿Te cambian repentinamente de horario o lugar de trabajo sin justificación técnica/operativa?',
    '¿Sufres conductas discriminatorias por tu género, raza, edad, religión u orientación?',
    '¿Se te aísla socialmente o se te prohíbe la comunicación con otras áreas de la empresa?',
  ]

  const [checked, setChecked] = useState<boolean[]>(new Array(preguntas.length).fill(false))

  const toggleCheck = (index: number) => {
    const updated = [...checked]
    checked[index] = !checked[index]
    setChecked(updated)
  }

  const totalChecked = checked.filter(Boolean).length

  return (
    <Card className="p-6 md:p-8 max-w-3xl mx-auto border-blue-light/40 shadow-card bg-white space-y-6">
      <div className="text-center space-y-2">
        <h3 className="font-heading font-bold text-h3 text-text-primary">
          ¿Estás experimentando acoso laboral?
        </h3>
        <p className="font-body text-sm text-text-secondary">
          Marca las situaciones que se presentan de forma persistente y demostrable en tu entorno de trabajo:
        </p>
      </div>

      <div className="space-y-3">
        {preguntas.map((pregunta, index) => {
          const isChecked = checked[index]
          return (
            <div
              key={index}
              onClick={() => toggleCheck(index)}
              className={`flex items-start space-x-3 p-3.5 rounded-btn border cursor-pointer transition-colors ${
                isChecked
                  ? 'bg-blue-pale/50 border-blue-primary text-blue-dark'
                  : 'bg-silver-light/50 border-silver-medium text-text-primary hover:border-blue-light'
              }`}
            >
              <div className="shrink-0 pt-0.5 text-blue-primary">
                {isChecked ? <CheckSquare size={20} /> : <Square size={20} />}
              </div>
              <span className="font-body text-sm font-medium leading-tight">
                {pregunta}
              </span>
            </div>
          )
        })}
      </div>

      {totalChecked > 0 && (
        <div className="p-4 bg-blue-pale/60 rounded-btn border border-blue-primary/30 space-y-2">
          <p className="font-heading font-semibold text-sm text-blue-dark">
            Has seleccionado {totalChecked} de {preguntas.length} conductas asociadas a acoso laboral.
          </p>
          <p className="font-body text-xs text-text-secondary">
            Si estas conductas ocurren de manera repetida, pública o sistemática, podrías estar ante una vulneración amparada por la Ley 1010 de 2006.
          </p>
        </div>
      )}

      <div className="flex items-start space-x-2 text-xs text-text-muted bg-silver-light p-3 rounded-btn border border-silver-medium">
        <AlertCircle size={16} className="shrink-0 mt-0.5 text-blue-primary" />
        <p>
          Este checklist es orientativo y no constituye un diagnóstico jurídico o dictamen oficial. Para evaluar las pruebas y la viabilidad legal de tu caso, solicita una asesoría confidencial con un abogado especializado de GIDO Abogados.
        </p>
      </div>
    </Card>
  )
}
