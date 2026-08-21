export interface Post {
  slug: string
  titulo: string
  categoria: string
  fecha: string
  tiempoLectura: string
  autor: {
    nombre: string
    cargo: string
    foto: string
  }
  excerpt: string
  imagen: string
  contenido: string
}

export const posts: Post[] = [
  {
    slug: 'despido-ilegal-colombia-guia-2024',
    titulo: '¿Cuándo es ilegal un despido en Colombia? Guía Completa 2024',
    categoria: 'Derecho Laboral',
    fecha: '15 de Agosto, 2024',
    tiempoLectura: '5 min de lectura',
    autor: {
      nombre: 'Dr. Gabriel Isidro Ortiz',
      cargo: 'Socio Fundador',
      foto: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    },
    excerpt: 'Conoce los casos en los que la terminación del contrato viola la ley colombiana y cómo exigir tu indemnización o reintegro inmediato.',
    imagen: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    contenido: `
El despido en Colombia está estrictamente regulado por el Código Sustantivo del Trabajo (CST). Aunque un empleador tiene la facultad de terminar un contrato unilateralmente, existen límites constitucionales e ilegales que no puede traspasar.

## 1. Despido sin Justa Causa
Cuando la empresa termina el contrato sin que el trabajador haya incurrido en ninguna de las faltas graves del Artículo 62 del CST, el despido es legal pero genera la obligación automática de pagar una **indemnización de perjuicios** (Art. 64 CST).

## 2. Despido de Trabajadores con Estabilidad Laboral Reforzada
Existen situaciones donde el despido es **completamente ineficaz o nulo**, ordenándose el **reintegro inmediato**:
- **Fuero de maternidad/lactancia:** Mujeres gestantes o en periodo de lactancia sin permiso previo del Inspector del Trabajo.
- **Fuero de salud:** Trabajadores con incapacidad médica, debilidad manifiesta o afectación a su salud.
- **Fuero sindical:** Dirigentes o creadores de sindicatos sin autorización judicial previa.
- **Prepensionados:** Trabajadores a los que les faltan menos de 3 años para cumplir los requisitos de pensión.

## 3. ¿Qué hacer ante un despido ilegal?
1. Guardar copia de la carta de despido y contratos.
2. No firmar documentos de renuncia coaccionada o paz y salvo con reservas.
3. Consultar a un abogado laboralista para interponer una Acción de Tutela o Demanda Laboral Ordinaria.
`,
  },
  {
    slug: 'acoso-laboral-ley-1010-guia-denuncia',
    titulo: 'Acoso Laboral: Cómo Denunciar bajo la Ley 1010 de 2006',
    categoria: 'Acoso Laboral',
    fecha: '02 de Agosto, 2024',
    tiempoLectura: '6 min de lectura',
    autor: {
      nombre: 'Dra. Sofia Elena Rodríguez',
      cargo: 'Abogada Especialista',
      foto: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80',
    },
    excerpt: 'Paso a paso para identificar y denunciar el acoso laboral ante el Comité de Convivencia y el Ministerio del Trabajo.',
    imagen: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=1200&q=80',
    contenido: `
La Ley 1010 de 2006 protege a los trabajadores colombianos frente a conductas persistentes que infundan miedo o busquen inducir la renuncia.

## Modalidades de Acoso Reconocidas
- Maltrato laboral
- Persecución laboral
- Discriminación laboral
- Entorpecimiento laboral
- Inequidad laboral
- Desprotección laboral

## Pasos para Denunciar
1. **Recolección de pruebas:** Guardar correos, mensajes, testimonios y registros de incidentes.
2. **Queja ante el Comité de Convivencia Laboral:** Instancia reservada y obligatoria en empresas públicas y privadas.
3. **Querella ante MINTRABAJO:** Si la conducta persiste o el comité no brinda solución efectiva.
`,
  },
  {
    slug: 'pension-invalidez-colombia-requisitos',
    titulo: 'Pensión de Invalidez en Colombia: Requisitos y Proceso de Calificación',
    categoria: 'Pensiones',
    fecha: '20 de Julio, 2024',
    tiempoLectura: '4 min de lectura',
    autor: {
      nombre: 'Dra. Diana Marcela Gómez',
      cargo: 'Socia Especialista',
      foto: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    },
    excerpt: 'Aprende cómo solicitar la pensión de invalidez por riesgo común o laboral y cómo impugnar dictámenes de pérdida de capacidad laboral.',
    imagen: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80',
    contenido: `
La pensión de invalidez ampara a quienes sufren una pérdida de capacidad laboral igual o superior al 50%.

## Requisitos Clave
- **Por Enfermedad o Accidente Común:** Haber cotizado al menos 50 semanas en los últimos 3 años anteriores a la fecha de estructuración.
- **Por Origen Laboral:** Amparado directamente por la ARL desde el primer día de afiliación.

## Dictamen de Invalidez
Emitido en primera oportunidad por la EPS, ARL o AFP. Si no estás de acuerdo con el porcentaje de invalidez o la fecha de estructuración, puedes apelar ante la Junta Regional y Nacional de Calificación de Invalidez.
`,
  },
  {
    slug: 'derechos-laborales-venezolanos-colombia',
    titulo: 'Derechos Laborales del Trabajador Venezolano con PPT en Colombia',
    categoria: 'Migratorio',
    fecha: '05 de Julio, 2024',
    tiempoLectura: '4 min de lectura',
    autor: {
      nombre: 'Dr. Óscar Eduardo Restrepo',
      cargo: 'Director Consultoría',
      foto: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    },
    excerpt: 'El Permiso por Protección Temporal (PPT) permite trabajar formalmente en Colombia con igualdad plena de derechos salariales y prestacionales.',
    imagen: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80',
    contenido: `
El Estatuto Temporal de Protección para Migrantes Venezolanos (ETPV) transformó la inserción laboral de ciudadanos venezolanos en Colombia.

## Igualdad de Derechos
Un trabajador extranjero regularizado mediante PPT tiene derecho a:
- Salario mínimo o pactado sin discriminación.
- Pago completo de prestaciones sociales (cesantías, prima, vacaciones).
- Afiliación a salud, pensión y ARL.
- Horas extras y recargos ley.
`,
  },
]

export function getAllPosts(): Post[] {
  return posts
}

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug)
}
