import { Building2, Code2, Compass, GraduationCap } from 'lucide-react';

export const SERVICES = [
  {
    id: 'transformacion',
    icon: Compass,
    title: 'Transformación Digital Institucional',
    description:
      'Modernizamos la operación académica y administrativa mediante hojas de ruta tecnológicas adaptadas a la realidad de cada institución.',
    highlights: [
      'Diagnóstico de madurez digital institucional',
      'Automatización de procesos y flujos académicos',
      'Gobierno de datos y analítica para rectoría',
    ],
    technicalScope: [
      'Auditoría integral de infraestructura, conectividad y plataformas académicas existentes.',
      'Diseño de arquitectura de procesos digitales (admisiones, cartera, gestión académica y bienestar).',
      'Implementación de tableros de control gerencial para rectores, vicerrectorías y consejos directivos.',
      'Plan de gestión del cambio y adopción progresiva con indicadores trimestrales.',
    ],
    targetAudience: 'Colegios privados, instituciones de educación superior y redes educativas.',
    estimatedDuration: '6 a 12 semanas por fase institucional',
  },
  {
    id: 'software',
    icon: Code2,
    title: 'Desarrollo e Implementación de Software Académico',
    description:
      'Construimos e integramos plataformas educativas, sistemas de gestión académica (SIS), aulas virtuales (LMS) y portales a medida.',
    highlights: [
      'Integración de LMS, calificaciones y matrículas',
      'Arquitecturas cloud seguras y de alta disponibilidad',
      'Interoperabilidad con ecosistemas existentes',
    ],
    technicalScope: [
      'Desarrollo de aplicaciones web y portales académicos con React, Node.js/APIs REST y bases de datos escalables.',
      'Despliegue, personalización e integración de entornos LMS (Moodle / Canvas / soluciones a medida) y SIS.',
      'Control de acceso basado en roles (RBAC), auditoría de sesiones y cifrado bajo estándares de seguridad.',
      'Cifrado de información, control de acceso y respaldos automatizados en la nube.',
    ],
    targetAudience: 'Instituciones educativas que requieren software propio o integración de sistemas.',
    estimatedDuration: '8 a 16 semanas según alcance funcional',
  },
  {
    id: 'capacitacion',
    icon: GraduationCap,
    title: 'Capacitación y Apropiación Tecnológica Docente',
    description:
      'Acompañamos a directivos y docentes en la adopción real de herramientas digitales, metodologías activas y competencias TIC.',
    highlights: [
      'Rutas formativas prácticas por niveles',
      'Acompañamiento pedagógico en aula digital',
      'Certificación de competencias tecnológicas',
    ],
    technicalScope: [
      'Evaluación inicial de competencias digitales del cuerpo docente y administrativo.',
      'Talleres prácticos presenciales y virtuales sobre evaluación digital, analítica de aula e IA aplicada.',
      'Mentoría personalizada en el uso cotidiano del LMS, registro académico y recursos interactivos.',
      'Entrega de guías institucionales, cápsulas de video y certificación de horas de formación.',
    ],
    targetAudience: 'Equipos docentes, coordinadores académicos y líderes TIC institucionales.',
    estimatedDuration: '4 a 10 semanas con acompañamiento continuo',
  },
  {
    id: 'asesoria',
    icon: Building2,
    title: 'Asesoría en Proyectos Públicos y Privados',
    description:
      'Estructuramos y ejecutamos proyectos EdTech de alto impacto para Secretarías de Educación, entes territoriales e instituciones privadas.',
    highlights: [
      'Estructuración técnica y pliegos EdTech',
      'Despliegue multisede y seguimiento territorial',
      'Indicadores de impacto para entidades públicas',
    ],
    technicalScope: [
      'Formulación técnica, presupuestal y normativa de proyectos de innovación educativa territorial.',
      'Acompañamiento en procesos contractuales, estudios previos y especificaciones técnicas de software/hardware.',
      'Despliegue coordinado en múltiples sedes urbanas y rurales con tableros de seguimiento.',
      'Generación de informes de impacto, cobertura y apropiación para entes de control y secretarías.',
    ],
    targetAudience: 'Secretarías de Educación, alcaldías, gobernaciones y alianzas público-privadas.',
    estimatedDuration: 'Alineado al cronograma contractual o vigencia territorial',
  },
];
