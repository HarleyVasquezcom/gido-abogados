'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Calculator, AlertCircle } from 'lucide-react'

type TipoTerminacion = 'sin_justa_causa' | 'con_justa_causa' | 'renuncia'

export const CalculadoraLiquidacion: React.FC = () => {
  const [salario, setSalario] = useState<string>('2000000')
  const [diasTrabajados, setDiasTrabajados] = useState<string>('360')
  const [tipoContrato, setTipoContrato] = useState<'indefinido' | 'fijo'>('indefinido')
  const [tipoTerminacion, setTipoTerminacion] = useState<TipoTerminacion>('sin_justa_causa')
  const [resultado, setResultados] = useState<{
    cesantias: number
    interesesCesantias: number
    prima: number
    vacaciones: number
    indemnizacion: number
    total: number
  } | null>(null)

  const calcular = (e: React.FormEvent) => {
    e.preventDefault()
    const sal = parseFloat(salario) || 0
    const dias = parseFloat(diasTrabajados) || 0

    // Conceptos prestaciones básicas (base 360 días)
    const cesantias = (sal * dias) / 360
    const interesesCesantias = (cesantias * dias * 0.12) / 360
    const prima = (sal * (dias % 180 || 180)) / 360
    const vacaciones = (sal * dias) / 720

    // Indemnización estimativa por despido sin justa causa
    let indemnizacion = 0
    if (tipoTerminacion === 'sin_justa_causa') {
      if (tipoContrato === 'indefinido') {
        if (sal <= 1300000 * 10) { // Menos de 10 SMMLV
          if (dias <= 360) {
            indemnizacion = 30 * (sal / 30)
          } else {
            const aniosExtra = (dias - 360) / 360
            indemnizacion = 30 * (sal / 30) + aniosExtra * 20 * (sal / 30)
          }
        } else {
          if (dias <= 360) {
            indemnizacion = 20 * (sal / 30)
          } else {
            const aniosExtra = (dias - 360) / 360
            indemnizacion = 20 * (sal / 30) + aniosExtra * 15 * (sal / 30)
          }
        }
      } else {
        // Fijo: salarios faltantes (ejemplo de 3 meses faltantes estimados)
        indemnizacion = sal * 3
      }
    }

    const total = cesantias + interesesCesantias + prima + vacaciones + indemnizacion

    setResultados({
      cesantias,
      interesesCesantias,
      prima,
      vacaciones,
      indemnizacion,
      total,
    })
  }

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val)
  }

  return (
    <Card className="p-6 md:p-8 max-w-3xl mx-auto border-blue-primary/30 shadow-card-hover bg-white">
      <div className="flex items-center space-x-3 mb-6">
        <div className="p-3 bg-blue-pale text-blue-primary rounded-btn">
          <Calculator size={28} />
        </div>
        <div>
          <h3 className="font-heading font-bold text-h3 text-text-primary">
            Calculadora Orientativa de Liquidación
          </h3>
          <p className="font-body text-xs text-text-muted">
            Estimado aproximado según parámetros básicos del CST colombiano.
          </p>
        </div>
      </div>

      <form onSubmit={calcular} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-heading text-sm font-semibold text-text-primary mb-2">
              Salario Mensual (COP)
            </label>
            <input
              type="number"
              value={salario}
              onChange={(e) => setSalario(e.target.value)}
              className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary"
              required
            />
          </div>

          <div>
            <label className="block font-heading text-sm font-semibold text-text-primary mb-2">
              Días Trabajados Total
            </label>
            <input
              type="number"
              value={diasTrabajados}
              onChange={(e) => setDiasTrabajados(e.target.value)}
              className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary"
              required
            />
          </div>

          <div>
            <label className="block font-heading text-sm font-semibold text-text-primary mb-2">
              Tipo de Contrato
            </label>
            <select
              value={tipoContrato}
              onChange={(e) => setTipoContrato(e.target.value as 'indefinido' | 'fijo')}
              className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary bg-white"
            >
              <option value="indefinido">Término Indefinido</option>
              <option value="fijo">Término Fijo</option>
            </select>
          </div>

          <div>
            <label className="block font-heading text-sm font-semibold text-text-primary mb-2">
              Tipo de Terminación
            </label>
            <select
              value={tipoTerminacion}
              onChange={(e) => setTipoTerminacion(e.target.value as TipoTerminacion)}
              className="w-full px-4 py-2.5 border border-silver-dark rounded-btn font-body text-sm focus:outline-none focus:border-blue-primary bg-white"
            >
              <option value="sin_justa_causa">Despido sin justa causa</option>
              <option value="con_justa_causa">Despido con justa causa</option>
              <option value="renuncia">Renuncia voluntaria</option>
            </select>
          </div>
        </div>

        <Button type="submit" variant="primary" className="w-full py-3">
          Calcular Estimación
        </Button>
      </form>

      {resultado && (
        <div className="mt-8 pt-6 border-t border-silver-medium space-y-4">
          <h4 className="font-heading font-bold text-h4 text-text-primary">
            Estimación de Conceptos:
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm font-body">
            <div className="bg-silver-light p-3 rounded-btn">
              <span className="text-text-muted text-xs block">Cesantías:</span>
              <span className="font-semibold text-text-primary">{formatCOP(resultado.cesantias)}</span>
            </div>
            <div className="bg-silver-light p-3 rounded-btn">
              <span className="text-text-muted text-xs block">Intereses Cesantías:</span>
              <span className="font-semibold text-text-primary">{formatCOP(resultado.interesesCesantias)}</span>
            </div>
            <div className="bg-silver-light p-3 rounded-btn">
              <span className="text-text-muted text-xs block">Prima de Servicios:</span>
              <span className="font-semibold text-text-primary">{formatCOP(resultado.prima)}</span>
            </div>
            <div className="bg-silver-light p-3 rounded-btn">
              <span className="text-text-muted text-xs block">Vacaciones:</span>
              <span className="font-semibold text-text-primary">{formatCOP(resultado.vacaciones)}</span>
            </div>
            <div className="bg-silver-light p-3 rounded-btn">
              <span className="text-text-muted text-xs block">Indemnización Estimada:</span>
              <span className="font-semibold text-text-primary">{formatCOP(resultado.indemnizacion)}</span>
            </div>
            <div className="bg-blue-pale p-3 rounded-btn border border-blue-primary/30">
              <span className="text-blue-dark text-xs block font-semibold">Total Estimado:</span>
              <span className="font-bold text-blue-dark text-base">{formatCOP(resultado.total)}</span>
            </div>
          </div>

          <div className="flex items-start space-x-2 text-xs text-status-warning bg-status-warning/10 p-3 rounded-btn border border-status-warning/20 mt-4">
            <AlertCircle size={18} className="shrink-0 mt-0.5" />
            <p>
              Este cálculo es orientativo. El monto real puede variar según variables de nómina, días no laborados, recargos y ausencias. Consulta con un abogado de GIDO Abogados para un dictamen exacto.
            </p>
          </div>
        </div>
      )}
    </Card>
  )
}
