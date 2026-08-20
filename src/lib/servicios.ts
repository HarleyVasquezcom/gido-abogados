export type Servicio = {
  slug: string
  titulo: string
  descripcionCorta: string
  icono: string // nombre del ícono Lucide
  esEspecializado: boolean
  ruta: string
}

export const servicios: Servicio[] = [
  { slug: 'derecho-laboral-individual', titulo: 'Derecho Laboral Individual', descripcionCorta: 'Defensa de trabajadores y empleadores en conflictos individuales', icono: 'User', esEspecializado: false, ruta: '/servicios/derecho-laboral-individual' },
  { slug: 'derecho-laboral-colectivo', titulo: 'Derecho Laboral Colectivo', descripcionCorta: 'Negociación colectiva, sindicatos y conflictos laborales colectivos', icono: 'Users', esEspecializado: false, ruta: '/servicios/derecho-laboral-colectivo' },
  { slug: 'despidos-y-liquidaciones', titulo: 'Despidos y Liquidaciones', descripcionCorta: 'Verificación de liquidaciones e indemnizaciones por despido', icono: 'FileX', esEspecializado: false, ruta: '/servicios/despidos-y-liquidaciones' },
  { slug: 'acoso-laboral', titulo: 'Acoso Laboral', descripcionCorta: 'Defensa y asesoría bajo la Ley 1010 de 2006', icono: 'AlertTriangle', esEspecializado: false, ruta: '/servicios/acoso-laboral' },
  { slug: 'seguridad-social-y-pensiones', titulo: 'Seguridad Social y Pensiones', descripcionCorta: 'Reclamaciones ante Colpensiones y fondos de pensiones', icono: 'Shield', esEspecializado: false, ruta: '/servicios/seguridad-social-y-pensiones' },
  { slug: 'contratos-de-trabajo', titulo: 'Contratos de Trabajo', descripcionCorta: 'Redacción, revisión y defensa de contratos laborales', icono: 'FileText', esEspecializado: false, ruta: '/servicios/contratos-de-trabajo' },
  { slug: 'consultoria-empresarial-hr', titulo: 'Consultoría Empresarial HR', descripcionCorta: 'Asesoría jurídica preventiva para empresas', icono: 'Building2', esEspecializado: false, ruta: '/servicios/consultoria-empresarial-hr' },
  { slug: 'derecho-penal-laboral', titulo: 'Derecho Penal Laboral', descripcionCorta: 'Defensa en conductas laborales con consecuencias penales', icono: 'Gavel', esEspecializado: true, ruta: '/servicios/derecho-penal-laboral' },
  { slug: 'responsabilidad-civil-empleador', titulo: 'Responsabilidad Civil del Empleador', descripcionCorta: 'Indemnizaciones plenas por accidentes y enfermedades laborales', icono: 'HeartPulse', esEspecializado: true, ruta: '/servicios/responsabilidad-civil-empleador' },
  { slug: 'derecho-administrativo-laboral', titulo: 'Derecho Administrativo Laboral', descripcionCorta: 'Defensa del empleado público y recursos ante el Estado', icono: 'Landmark', esEspecializado: true, ruta: '/servicios/derecho-administrativo-laboral' },
  { slug: 'tutelas-derechos-fundamentales-laborales', titulo: 'Tutelas por Derechos Fundamentales', descripcionCorta: 'Protección constitucional inmediata de derechos laborales', icono: 'Zap', esEspecializado: true, ruta: '/servicios/tutelas-derechos-fundamentales-laborales' },
  { slug: 'derecho-migratorio-laboral', titulo: 'Derecho Migratorio Laboral', descripcionCorta: 'Visas, permisos y derechos de trabajadores extranjeros', icono: 'Plane', esEspecializado: true, ruta: '/servicios/derecho-migratorio-laboral' },
  { slug: 'inspeccion-trabajo-y-sanciones', titulo: 'Inspección del Trabajo y Sanciones', descripcionCorta: 'Defensa ante MINTRABAJO y recursos contra sanciones', icono: 'Search', esEspecializado: true, ruta: '/servicios/inspeccion-trabajo-y-sanciones' },
]
