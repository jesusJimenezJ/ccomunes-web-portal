export const INSTITUCION = {
  nombreCorto: 'CCOMUNES',
  nombreCompleto: 'Colectivo Comunitario de Egresados y Estudiantes de Psicología',
  lema: 'Conocimiento Crítico · Acción Colectiva',
  slogan: 'La organización comunitaria transforma realidades',
  fundacion: 'Lima, 2016',
  aniversario: '10.º Aniversario (2016 – 2026)',
  domicilioLegal: 'Av. Jaime Herrera Ardiles 337, Pueblo Libre, Lima, Perú',
  correo: 'psicologiaccomunitaria@gmail.com',
  whatsapp: '(+51) 976 968 901',
  whatsappUrl: 'https://wa.me/51976968901',
    canalWhatsapp: 'https://whatsapp.com/channel/0029VbEVorbJkK73c7U4NK3c',
    linkedin: 'https://www.linkedin.com/company/ccomunes/',
  lmsUrl: (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.hostname.endsWith('.localhost')) ? 'http://ccomunes.localhost:8080/lms' : 'https://jesusjimenezj.github.io/aula-virtual-ccomunes-pages/'),
  mision: 'Co-construir conocimientos críticos de la realidad social y desarrollar procesos formativos, investigativos, de intervención comunitaria e incidencia política desde una perspectiva horizontal, participativa y transformadora junto a organizaciones sociales, estudiantes y territorios.',
  vision: 'Ser un referente latinoamericano en Psicología Social-Comunitaria crítica y praxis territorial, articulando redes sólidas de apoyo mutuo, autogestión comunitaria y producción académica abierta al servicio de la transformación social.',
  redes: [
    { nombre: 'Linktree Oficial', usuario: 'linktr.ee/ccomunes', url: 'https://linktr.ee/ccomunes', tag: 'Todos los enlaces' },
    { nombre: 'Facebook', usuario: '/Ccomunes', url: 'https://www.facebook.com/Ccomunes', tag: 'Comunidad y eventos' },
    { nombre: 'Instagram', usuario: '@ccomunes.oficial', url: 'https://www.instagram.com/ccomunes.oficial', tag: 'Convocatorias y crónicas' },
    { nombre: 'TikTok', usuario: '@colectivo.ccomunes', url: 'https://www.tiktok.com/@colectivo.ccomunes', tag: 'Divulgación crítica' },
    { nombre: 'YouTube', usuario: 'CCOMUNES Psicología', url: 'https://www.youtube.com/@colectivoccomunes8536', tag: 'Ponencias y seminarios' },
    { nombre: 'WhatsApp Institucional', usuario: '+51 976 968 901', url: 'https://wa.me/51976968901', tag: 'Consultas directas' },
    { nombre: 'Canal de WhatsApp', usuario: 'CCOMUNES Oficial', url: 'https://whatsapp.com/channel/0029VbEVorbJkK73c7U4NK3c', tag: 'Difusión y comunidad' },
    { nombre: 'LinkedIn', usuario: '/company/ccomunes', url: 'https://www.linkedin.com/company/ccomunes/', tag: 'Red profesional e institucional' },
  ],
};

export const ESTRUCTURA_ORGANIZATIVA = [
  {
    nivel: 'Órgano Supremo · Art. 18–25',
    cargo: 'Asamblea General de Asociados',
    descripcion: 'Conformada por asociados Fundadores y Concurrentes. Define los lineamientos estratégicos, aprueba la memoria y balance anual, y elige democráticamente al Consejo Directivo.',
  },
  {
    nivel: 'Órgano Ejecutivo · Art. 26–35',
    cargo: 'Consejo Directivo',
    descripcion: 'Integrado por Presidencia, Vicepresidencia, Secretaría y Tesorería (ejercicio ad honorem). Ejerce la representación legal y coordina la ejecución de planes y convenios.',
  },
  {
    nivel: 'Comisiones de Trabajo · Art. 3e',
    cargo: '5 Comisiones Internas Horizontales',
    descripcion: 'Comisión de Comunicaciones, Comisión de Proyectos Sociales, Comisión de Salud Mental Comunitaria, Comisión de Investigación Social y Comisión de Psicología Social Comunitaria.',
  },
];

export const EQUIPO_CCOMUNES = [
  {
    id: 1,
    nombre: 'Kevin Sifuentes',
    cargo: 'Presidencia · Consejo Directivo',
    comision: 'Psicología Social Comunitaria y Articulación Institucional',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-1.jpeg`,
    linkedin: '',
    bio: 'Psicólogo comunitario enfocado en articulación interinstitucional, formación crítica y fortalecimiento de organizaciones sociales de base.',
  },
  {
    id: 2,
    nombre: 'Benjamín Ronaldo Bazán Joaquín',
    cargo: 'Consejo Directivo · Investigación',
    comision: 'Comisión de Investigación Social y Mapeo Nacional',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-2.jpeg`,
    linkedin: 'https://www.linkedin.com/in/benjamin-ronaldo-bazan-joaquin-425635213/',
    bio: 'Especialista en metodologías participativas, sistematización de experiencias y mapeo de la Psicología Social Comunitaria en el Perú.',
  },
  {
    id: 3,
    nombre: 'Jesús Jiménez Javeliano',
    cargo: 'Consejo Directivo · Proyectos',
    comision: 'Comisión de Proyectos Sociales y Territorio',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-3.jpeg`,
    linkedin: 'https://www.linkedin.com/in/jesus-jimenez-34851799/',
    bio: 'Gestor de proyectos sociales participativos, diagnóstico territorial y acompañamiento a redes comunitarias y juveniles.',
  },
  {
    id: 4,
    nombre: 'Diva Endrina Castillo Calixto',
    cargo: 'Consejo Directivo · Salud Mental',
    comision: 'Comisión de Salud Mental Comunitaria',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-4.jpeg`,
    linkedin: 'https://www.linkedin.com/in/diva-endrina-castillo-calixto-b50a4618b/',
    bio: 'Psicóloga dedicada al cuidado colectivo, redes de apoyo mutuo, enfoque de género y salud mental comunitaria situada.',
  },
  {
    id: 5,
    nombre: 'Hernán Eduardo Quiroz López',
    cargo: 'Integrante · Comisión Territorial',
    comision: 'Comisión de Proyectos Sociales y Educación Popular',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-5.jpeg`,
    linkedin: 'https://www.linkedin.com/in/hern%C3%A1n-eduardo-quiroz-l%C3%B3pez-1780971b0/',
    bio: 'Facilitador de talleres participativos, memoria colectiva y procesos formativos con colectivos juveniles y comunitarios.',
  },
  {
    id: 6,
    nombre: 'Dino Isaac Estrada Flores',
    cargo: 'Integrante · Comisión Académica',
    comision: 'Comisión de Psicología Social Comunitaria',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-6.jpeg`,
    linkedin: 'https://www.linkedin.com/in/dino-isaac-estrada-flores-7b5235139/',
    bio: 'Investigador y docente en procesos psicosociales, participación ciudadana y metodologías cualitativas críticas.',
  },
  {
    id: 7,
    nombre: 'Yusara Cóndor',
    cargo: 'Integrante · Comisión de Género y Cuidados',
    comision: 'Comisión de Salud Mental Comunitaria',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-7.jpeg`,
    linkedin: 'https://www.linkedin.com/in/yusara-c%C3%B3ndor/',
    bio: 'Trabaja en metodologías feministas, redes de mujeres organizadas, ollas comunes y acompañamiento psicosocial.',
  },
  {
    id: 8,
    nombre: 'Cristhian Mescua Elescano',
    cargo: 'Integrante · Comisión de Comunicaciones',
    comision: 'Comisión de Comunicaciones y Divulgación Crítica',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-8.jpeg`,
    linkedin: 'https://www.linkedin.com/in/cristhian-mescua-elescano-200881182/',
    bio: 'Responsable de estrategias comunicacionales, técnicas audiovisuales, fotovoz y difusión abierta del conocimiento.',
  },
];

export const CARRUSEL_FOTOS_HOME = [
  {
    titulo: 'Escuelas de Verano y Formación Comunitaria',
    subtitulo: 'Espacios horizontales de diálogo de saberes entre estudiantes, egresados y líderes sociales.',
    etiqueta: 'Formación Crítica',
    colorFondo: 'linear-gradient(135deg, #1B5E20 0%, #2E7D32 100%)',
  },
  {
    titulo: 'Trabajo Territorial y Redes de Apoyo Mutuo',
    subtitulo: 'Acompañamiento psicosocial situado en barrios, ollas comunes y organizaciones de base.',
    etiqueta: 'Acción Colectiva',
    colorFondo: 'linear-gradient(135deg, #3E2723 0%, #5D4037 100%)',
  },
  {
    titulo: 'Jornadas Internacionales y Seminarios Interuniversitarios',
    subtitulo: 'Articulación académica con UNMSM, UNSAAC, CBC y colectivos latinoamericanos.',
    etiqueta: '10.º Aniversario',
    colorFondo: 'linear-gradient(135deg, #92400E 0%, #B45309 100%)',
  },
];

export const EVENTOS_2027 = [
  {
    numero: '01',
    titulo: 'Escuela de Verano de Psicología Social Comunitaria',
    categoria: 'Programa Insignia 2027',
    modalidad: 'Híbrido / Aula Virtual Ccomunes',
    descripcion: 'Encuentro intensivo de formación crítica, talleres metodológicos y análisis de experiencias territoriales en América Latina.',
  },
  {
    numero: '02',
    titulo: 'Curso de Metodologías y Técnicas Participativas en Psicología Social Comunitaria',
    categoria: 'Curso Especializado',
    modalidad: 'Virtual Sincrónico · Certificación Vigesimal',
    descripcion: 'Herramientas prácticas de mapeo colectivo, diagnóstico participativo, devolución sistemática e Investigación-Acción Participativa (IAP).',
  },
  {
    numero: '03',
    titulo: 'Curso de Fotovoz y Técnicas Audiovisuales en Psicología Social Comunitaria',
    categoria: 'Taller Metodológico',
    modalidad: 'Virtual / Práctica Territorial',
    descripcion: 'Uso de la fotografía participativa, narrativa visual y registro audiovisual como dispositivos de memoria y transformación comunitaria.',
  },
  {
    numero: '04',
    titulo: 'Curso Especializado en Salud Mental Comunitaria',
    categoria: 'Curso Especializado',
    modalidad: 'Aula Virtual Ccomunes',
    descripcion: 'Abordaje situado del cuidado colectivo, redes de apoyo mutuo, primeros auxilios psicológicos y articulación con servicios comunitarios.',
  },
  {
    numero: '05',
    titulo: 'Curso de Psicología Social',
    categoria: 'Formación Base',
    modalidad: 'Aula Virtual Ccomunes',
    descripcion: 'Fundamentos críticos de la Psicología Social latinoamericana, subjetividad, poder, vida cotidiana y procesos grupales.',
  },
  {
    numero: '06',
    titulo: 'Congreso Internacional de Psicología Social Crítica y Psicología Social Comunitaria',
    categoria: 'Evento Internacional 2027',
    modalidad: 'Presencial y Transmisión Virtual',
    descripcion: 'Espacio internacional de intercambio de investigaciones, ponencias magistrales, mesas temáticas y redes latinoamericanas.',
  },
  {
    numero: '07',
    titulo: 'Curso de Metodologías Feministas en Psicología Social Comunitaria',
    categoria: 'Curso Especializado',
    modalidad: 'Aula Virtual Ccomunes',
    descripcion: 'Epistemologías feministas, enfoque interseccional, ética del cuidado y praxis investigativa situada junto a mujeres y disidencias.',
  },
];

export const EVENTOS_PREVIOS = [
  { anio: '2026', titulo: 'Curso-Taller de Diseño y Formulación de Proyectos Sociales (I y II Edición)', alianza: 'CCOMUNES + Centro Federado CCSS UNMSM', tipo: 'Curso-Taller' },
  { anio: '2026', titulo: 'Seminario de Psicología Social Comunitaria', alianza: 'CCOMUNES + Centro Federado Psicología UNSAAC (Cusco)', tipo: 'Seminario' },
  { anio: '2026', titulo: 'Seminario de Salud Mental Comunitaria', alianza: 'CCOMUNES + Centro Bartolomé de las Casas (CBC)', tipo: 'Seminario' },
  { anio: '2025', titulo: 'Jornada Internacional de Psicología Social y Comunitaria', alianza: 'CCOMUNES · Red Latinoamericana', tipo: 'Jornada Internacional' },
  { anio: '2024', titulo: 'Escuela de Verano en Psicología Social Comunitaria y Metodologías Participativas', alianza: 'CCOMUNES · Lima, Perú', tipo: 'Escuela de Verano' },
  { anio: '2016–2023', titulo: 'Ciclos de Formación Comunitaria, Conversatorios Territoriales y Talleres de IAP', alianza: 'CCOMUNES · Organizaciones de Base', tipo: 'Trayectoria Histórica' },
];

export const PROYECTOS_SOCIALES_LISTA = [
  {
    id: 'proy-1',
    estado: 'En Ejecución · 2026',
    titulo: 'Fortalecimiento de Redes Comunitarias de Cuidado y Salud Mental en Lima Metropolitana',
    territorio: 'Lima Sur y Lima Centro (Pueblo Libre / VMT)',
    eje: 'Salud mental comunitaria',
    aliados: 'Organizaciones vecinales, ollas comunes y promotores comunitarios',
    descripcion: 'Acompañamiento psicosocial participativo, grupos de apoyo mutuo entre lideresas y capacitación en primeros auxilios psicológicos comunitarios.',
  },
  {
    id: 'proy-2',
    estado: 'Ejecutado · 2025',
    titulo: 'Sistematización Participativa y Memoria Colectiva con Organizaciones Juveniles',
    territorio: 'Lima y Cusco',
    eje: 'Poder y participación',
    aliados: 'Colectivos juveniles y centros federados universitarios',
    descripcion: 'Talleres de cartografía social, fotovoz y diseño de proyectos ciudadanos liderados por jóvenes en contextos urbanos y periurbanos.',
  },
  {
    id: 'proy-3',
    estado: 'En Articulación · 2026–2027',
    titulo: 'Diagnóstico Participativo de Saberes Comunitarios y Salud Intercultural',
    territorio: 'Cusco y Ayacucho',
    eje: 'Ruralidad',
    aliados: 'Centro Bartolomé de las Casas (CBC) y asociaciones locales',
    descripcion: 'Investigación-Acción Participativa orientada a documentar estrategias comunitarias de bienestar y prevención en contextos rurales.',
  },
];

export const FINES_ESTATUTO = [
  { inciso: 'Artículo 3 · Inciso a)', titulo: 'Formación Académica, Científica y Comunitaria', detalle: 'Organizar capacitaciones, cursos, talleres, charlas, seminarios, diplomados y congresos desde un enfoque comunitario y crítico de la realidad social para generar una praxis transformadora.' },
  { inciso: 'Artículo 3 · Inciso b)', titulo: 'Investigación Crítica, Publicaciones y Políticas Públicas', detalle: 'Realizar investigación académica y científica comunitaria, difundir sus resultados mediante publicaciones abiertas y elaborar informes técnicos y propuestas normativas o de políticas públicas.' },
  { inciso: 'Artículo 3 · Inciso c)', titulo: 'Promoción de la Psicología Social-Comunitaria Latinoamericana', detalle: 'Promover de manera crítica la perspectiva de la Psicología Social-Comunitaria latinoamericana en estudiantes y egresados del Perú y la región.' },
  { inciso: 'Artículo 3 · Inciso d)', titulo: 'Articulación Interinstitucional y Acción Social', detalle: 'Articular esfuerzos con instituciones públicas, privadas y de la sociedad civil en labores investigativas, interventivas y de acción social.' },
  { inciso: 'Artículo 3 · Inciso e)', titulo: 'Gobernanza Horizontal y Participativa', detalle: 'Consolidar una estructura organizativa horizontal y participativa que sostenga la acción colectiva de la Asociación.' },
];

export const AREAS_ESTATUTARIAS = [
  { id: 'formacion', numero: '01', titulo: 'Formación y Capacitación', articulo: 'Art. 3 inc. a)', resumen: 'Cursos, talleres, seminarios, escuelas de verano y congresos críticos y participativos.', ruta: '/lms', cta: 'Ir al Aula Virtual', externo: true },
  { id: 'investigacion', numero: '02', titulo: 'Investigación Social', articulo: 'Art. 3 inc. b)', resumen: 'Producción de conocimiento crítico desde y con las comunidades, difundido en publicaciones abiertas.', ruta: '/repositorio', cta: 'Explorar Repositorio' },
  { id: 'proyectos', numero: '03', titulo: 'Proyectos Sociales', articulo: 'Art. 3 inc. d)', resumen: 'Diseño, formulación e implementación de intervenciones con impacto social junto a organizaciones de base.', ruta: '/proyectos-sociales', cta: 'Ver Proyectos Sociales' },
  { id: 'asesoria', numero: '04', titulo: 'Asesoría y Consultoría', articulo: 'Art. 3 inc. d)', resumen: 'Acompañamiento técnico y metodológico a procesos organizativos en instituciones públicas y sociedad civil.', ruta: '/servicios', cta: 'Solicitar Asesoría' },
  { id: 'incidencia', numero: '05', titulo: 'Incidencia Política', articulo: 'Art. 3 inc. b)', resumen: 'Informes técnicos, propuestas normativas y diálogo ciudadano para políticas públicas más justas.', ruta: '/servicios#incidencia', cta: 'Ver Propuestas' },
];

export const EJES_TEMATICOS = [
  { num: '01', titulo: 'Comunidad y sentido de comunidad', desc: 'Vínculos territoriales, identidad colectiva, memoria y tejido social.' },
  { num: '02', titulo: 'Poder y participación', desc: 'Democracia participativa, liderazgo horizontal y toma de decisiones.' },
  { num: '03', titulo: 'Cambio y transformación social', desc: 'Praxis transformadora, apoyo mutuo y autogestión desde las comunidades.' },
  { num: '04', titulo: 'Género y sexualidad', desc: 'Enfoque interseccional, cuidados colectivos y equidad en territorios.' },
  { num: '05', titulo: 'Salud mental comunitaria', desc: 'Acompañamiento psicosocial situado, prevención y redes comunitarias.' },
  { num: '06', titulo: 'Movimientos sociales', desc: 'Acción colectiva, organización ciudadana y defensa de derechos.' },
  { num: '07', titulo: 'Activismos religiosos', desc: 'Espiritualidades comprometidas, fe y organización social comunitaria.' },
  { num: '08', titulo: 'Ruralidad', desc: 'Procesos psicosociales, territorialidad y saberes en contextos rurales.' },
  { num: '09', titulo: 'Metodologías de investigación cualitativa', desc: 'Investigación-Acción Participativa (IAP), fotovoz y diálogo de saberes.' },
];

export const INICIATIVAS_OBSERVATORIO_SEED = [
  {
    id: 'obs-1',
    nombre: 'Red de Ollas Comunes y Cuidado Colectivo Lima Sur',
    tipo: 'Red de Apoyo Mutuo',
    region: 'Lima',
    distrito: 'Villa María del Triunfo',
    ubicacionMapa: 'Villa María del Triunfo, Lima, Perú',
    eje: 'Salud mental comunitaria',
    anioInicio: 2020,
    descripcion: 'Articulación vecinal de seguridad alimentaria, soporte emocional entre lideresas y gestión comunitaria de recursos.',
  },
  {
    id: 'obs-2',
    nombre: 'Colectivo Juvenil Memoria y Territorio del Sur Andino',
    tipo: 'Colectivo Juvenil',
    region: 'Cusco',
    distrito: 'Cusco / Quispicanchi',
    ubicacionMapa: 'Plaza de Armas, Cusco, Perú',
    eje: 'Movimientos sociales',
    anioInicio: 2019,
    descripcion: 'Procesos de educación popular, recuperación de memoria oral y participación juvenil en gobiernos locales.',
  },
  {
    id: 'obs-3',
    nombre: 'Asociación de Promotoras Rurales de Salud y Buen Vivir',
    tipo: 'Organización Comunitaria',
    region: 'Ayacucho',
    distrito: 'Huamanga',
    ubicacionMapa: 'Huamanga, Ayacucho, Perú',
    eje: 'Ruralidad',
    anioInicio: 2018,
    descripcion: 'Acompañamiento psicosocial intercultural y prevención de violencias desde saberes comunitarios quechuas.',
  },
];

export const MAPEO_PERU_SEED = [
  {
    id: 'map-1',
    entidad: 'Maestría en Psicología Comunitaria',
    institucion: 'Pontificia Universidad Católica del Perú (PUCP)',
    categoria: 'Programa de Formación / Diplomado',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Lima',
    ubicacionMapa: 'Pontificia Universidad Católica del Perú, San Miguel, Lima, Perú',
    enlace: 'https://posgrado.pucp.edu.pe',
  },
  {
    id: 'map-2',
    entidad: 'Grupo de Investigación en Psicología Comunitaria (GIPC)',
    institucion: 'Pontificia Universidad Católica del Perú (PUCP)',
    categoria: 'Grupo de Investigación',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Lima',
    ubicacionMapa: 'Pontificia Universidad Católica del Perú, San Miguel, Lima, Perú',
    enlace: 'mailto:grupo.psicomunitaria@pucp.pe',
  },
  {
    id: 'map-3',
    entidad: 'Grupo de Psicología Social y Sociedad (GPSS)',
    institucion: 'Pontificia Universidad Católica del Perú (PUCP)',
    categoria: 'Grupo de Investigación',
    enfoque: 'Psicología Social',
    region: 'Lima',
    ubicacionMapa: 'Pontificia Universidad Católica del Perú, San Miguel, Lima, Perú',
    enlace: 'mailto:grupo.gpps@pucp.edu.pe',
  },
  {
    id: 'map-4',
    entidad: 'Grupo de Investigación PSOCYDEH (Desarrollo Humano y Violencia Social)',
    institucion: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    categoria: 'Grupo de Investigación',
    enfoque: 'Psicología Social',
    region: 'Lima',
    ubicacionMapa: 'Facultad de Psicología UNMSM, Lima, Perú',
    enlace: 'mailto:carenasi@unmsm.edu.pe',
  },
  {
    id: 'map-5',
    entidad: 'Centro de Estudios sobre Violencia, Criminalidad y Ciudadanía (CEVCRI)',
    institucion: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    categoria: 'Grupo de Investigación',
    enfoque: 'Psicología Social',
    region: 'Lima',
    ubicacionMapa: 'Facultad de Psicología UNMSM, Lima, Perú',
    enlace: 'https://www.instagram.com/cevcri.pe/',
  },
  {
    id: 'map-6',
    entidad: 'Cátedra y Taller de Psicología Comunitaria y Formulación de Proyectos',
    institucion: 'Universidad Nacional Mayor de San Marcos (UNMSM)',
    categoria: 'Cátedra / Asignatura Universitaria',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Lima',
    ubicacionMapa: 'Facultad de Psicología UNMSM, Lima, Perú',
    enlace: 'https://psicologia.unmsm.edu.pe',
  },
  {
    id: 'map-7',
    entidad: 'Círculo de Psicología y Sociedad',
    institucion: 'Universidad de Lima (ULIMA)',
    categoria: 'Línea de Investigación',
    enfoque: 'Psicología Social',
    region: 'Lima',
    ubicacionMapa: 'Universidad de Lima, Santiago de Surco, Lima, Perú',
    enlace: 'mailto:ravelasq@ulima.edu.pe',
  },
  {
    id: 'map-8',
    entidad: 'Grupo de Investigación en Psicología, Bienestar y Sociedad',
    institucion: 'Universidad de Lima (ULIMA)',
    categoria: 'Grupo de Investigación',
    enfoque: 'Psicología Social',
    region: 'Lima',
    ubicacionMapa: 'Universidad de Lima, Santiago de Surco, Lima, Perú',
    enlace: 'mailto:aburga@ulima.edu.pe',
  },
  {
    id: 'map-9',
    entidad: 'Área de Psicología Social Comunitaria, Política y Ambiental',
    institucion: 'Universidad Peruana Cayetano Heredia (UPCH)',
    categoria: 'Cátedra / Asignatura Universitaria',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Lima',
    ubicacionMapa: 'Universidad Peruana Cayetano Heredia, San Martín de Porres, Lima, Perú',
    enlace: 'https://www.cayetano.edu.pe',
  },
  {
    id: 'map-10',
    entidad: 'Cátedra de Psicología Social, Grupos y Psicología Comunitaria',
    institucion: 'Universidad Nacional de San Agustín de Arequipa (UNSA)',
    categoria: 'Cátedra / Asignatura Universitaria',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Arequipa',
    ubicacionMapa: 'Universidad Nacional de San Agustín, Arequipa, Perú',
    enlace: 'https://www.unsa.edu.pe',
  },
  {
    id: 'map-11',
    entidad: 'Cátedra de Psicología Comunitaria, Violencia y Psicología Política',
    institucion: 'Universidad Nacional de San Antonio Abad del Cusco (UNSAAC)',
    categoria: 'Cátedra / Asignatura Universitaria',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Cusco',
    ubicacionMapa: 'Universidad Nacional de San Antonio Abad del Cusco, Perú',
    enlace: 'https://www.unsaac.edu.pe',
  },
  {
    id: 'map-12',
    entidad: 'Cátedra y Prácticas Preprofesionales en Psicología Social Comunitaria',
    institucion: 'Universidad Nacional Pedro Ruiz Gallo (UNPRG)',
    categoria: 'Cátedra / Asignatura Universitaria',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Lambayeque',
    ubicacionMapa: 'Universidad Nacional Pedro Ruiz Gallo, Lambayeque, Perú',
    enlace: 'https://www.unprg.edu.pe',
  },
  {
    id: 'map-13',
    entidad: 'Cátedra de Psicología Social y Comunitaria y Gestión Pública',
    institucion: 'Universidad Nacional Hermilio Valdizán (UNHEVAL)',
    categoria: 'Cátedra / Asignatura Universitaria',
    enfoque: 'Psicología Social Comunitaria',
    region: 'Huánuco',
    ubicacionMapa: 'Universidad Nacional Hermilio Valdizán, Huánuco, Perú',
    enlace: 'https://www.unheval.edu.pe',
  },
  {
    id: 'map-14',
    entidad: 'CCOMUNES — Colectivo Comunitario de Psicología Social',
    institucion: 'Asociación Civil sin Fines de Lucro (Lima · Red Nacional)',
    categoria: 'Programa de Formación / Diplomado',
    enfoque: 'Salud Mental Comunitaria',
    region: 'Lima',
    ubicacionMapa: 'Av. Jaime Herrera Ardiles 337, Pueblo Libre, Lima, Perú',
    enlace: 'https://linktr.ee/ccomunes',
  },
];

export const REPOSITORIO_PROPIO_SEED = [
  {
    id: 'rep-1',
    titulo: 'Informe de Sistematización de Experiencias: I Escuela de Verano de Psicología Social Comunitaria (2019)',
    tipo: 'Sistematización de Experiencia',
    autores: 'Benjamín Ronaldo Bazán Joaquín (Coord. General), Fátima del Rosario Alva Guillén, Kelly Rocío De la Cruz Torralva, Yuly Ana Huayre Cochachín, Jesús Jiménez Javeliano y Yusara Cóndor Carrillo',
    anio: 2019,
    eje: 'Comunidad y sentido de comunidad',
    archivoUrl: 'https://docs.google.com/document/d/1PKthISOX8zZVYsTa7BVOIY0hRir_byjOr19eTfvnHsA/edit?usp=sharing',
    resumen: 'Sistematización participativa de los aprendizajes, metodologías y encuentros desarrollados durante la I Escuela de Verano de Psicología Social Comunitaria organizada por CCOMUNES en 2019.'
  },
  {
    id: 'rep-2',
    titulo: 'La participación social y comunitaria en los Centros de Salud Mental Comunitaria en Lima, Callao y Huancavelica',
    tipo: 'Artículo / Investigación',
    autores: 'Grupo de Investigación CCOMUNES (Dino Estrada Flores, Cristhian Mescua Elescano, Diva Castillo Calixto, Sandra Rivas Gavidia, Marco La Rosa Fuentes, Kelly De la Cruz Torralva) y Grupo de Investigación en Psicología Comunitaria — PUCP (Miryam Rivera Holguín, Tesania Velázquez Castro)',
    anio: 2019,
    eje: 'Salud mental comunitaria',
    archivoUrl: 'https://docs.google.com/document/d/1d7nKfkkS5PvLr5t0Z5M0VV1cHhbtbmxe/edit?usp=sharing&ouid=112994861493335200202&rtpof=true&sd=true',
    resumen: 'Investigación interinstitucional sobre los procesos, alcances y desafíos de la participación comunitaria en los Centros de Salud Mental Comunitaria (CSMC) de Lima, Callao y Huancavelica.'
  },
  {
    id: 'rep-3',
    titulo: 'Brevísima historia del Colectivo CCOMUNES (Presentación del evento "Nuevas visiones de la Psicología social-comunitaria en el Perú", UNMSM)',
    tipo: 'Ponencia / Evento Aniversario',
    autores: 'Benjamín Ronaldo Bazán Joaquín · Evento 10.º Aniversario (04/10/2026, Facultad de Psicología UNMSM)',
    anio: 2026,
    eje: 'Comunidad y sentido de comunidad',
    archivoUrl: 'https://drive.google.com/file/d/1p-eAgn3o6aGWc0-8tF4RQyRRip_uUF7n/view?usp=sharing',
    resumen: 'Recorrido histórico por la fundación, hitos formativos, redes y trayectoria organizativa del Colectivo Comunitario de Estudiantes y Egresados/as de Psicología (2016–2026), presentado el 4 de octubre de 2026 en la UNMSM.'
  },
  {
    id: 'rep-4',
    titulo: 'Un panorama global contemporáneo de la psicología social: Vertientes, intersecciones epistemológicas y tendencias de desarrollo actual en la psicología social',
    tipo: 'Ponencia / Evento Aniversario',
    autores: 'Jesús Jiménez Javeliano · Evento 10.º Aniversario (04/10/2026, Facultad de Psicología UNMSM)',
    anio: 2026,
    eje: 'Metodologías de investigación cualitativa',
    archivoUrl: 'https://drive.google.com/file/d/1z5fKO0SGADl_jBULgx_11xLlpNInTYro/view?usp=sharing',
    resumen: 'Ponencia presentada en el evento conmemorativo de los 10 años de CCOMUNES (UNMSM, 04/10/2026) sobre cartografía epistemológica, vertientes contemporáneas, niveles metodológicos y mapeo de la psicología social en el Perú.'
  },
  {
    id: 'rep-5',
    titulo: 'Aprender de lo vivido para transformar la práctica: I Escuela de Verano de Psicología Social Comunitaria',
    tipo: 'Ponencia / Evento Aniversario',
    autores: 'Yusara Cóndor Carrillo · Evento 10.º Aniversario (04/10/2026, Facultad de Psicología UNMSM)',
    anio: 2026,
    eje: 'Cambio y transformación social',
    archivoUrl: 'https://drive.google.com/file/d/1w_By0cW2fg7p30RxZOMzeS_A46wBbOki/view?usp=sharing',
    resumen: 'Reflexión crítica presentada en el evento conmemorativo (UNMSM, 04/10/2026) sobre los aprendizajes pedagógicos, metodológicos y comunitarios de la I Escuela de Verano 2019.'
  },
  {
    id: 'rep-6',
    titulo: 'Padecimiento, participación y transformación social en la salud mental comunitaria',
    tipo: 'Ponencia / Evento Aniversario',
    autores: 'Dino Isaac Estrada Flores · Evento 10.º Aniversario (04/10/2026, Facultad de Psicología UNMSM)',
    anio: 2026,
    eje: 'Salud mental comunitaria',
    archivoUrl: 'https://drive.google.com/file/d/13ZNFutZVhZwlyolown8xxQhd4AJ82_gd/view?usp=sharing',
    resumen: 'Ponencia presentada en el evento conmemorativo de los 10 años de CCOMUNES (UNMSM, 04/10/2026) sobre el vínculo entre sufrimiento psicosocial, acción colectiva y salud mental comunitaria en el Perú.'
  },
];

export const BIBLIOTECA_SEED = [
  {
    id: 'bib-1',
    titulo: 'Introducción a la psicología comunitaria. Desarrollo, conceptos y procesos',
    autor: 'Maritza Montero',
    anio: 2004,
    eje: 'Comunidad y sentido de comunidad',
    tipo: 'Libro Clásico',
    driveUrl: 'https://drive.google.com/file/d/1-UhdhFShmE1as56KS6APd37Bt96jYZMS/view?usp=sharing',
    ficha: 'Obra fundacional de la Psicología Social-Comunitaria latinoamericana sobre problematización, fortalecimiento y sentido de comunidad (Paidós).'
  },
  {
    id: 'bib-2',
    titulo: 'Hacer para transformar. El método en la psicología comunitaria',
    autor: 'Maritza Montero',
    anio: 2006,
    eje: 'Metodologías de investigación cualitativa',
    tipo: 'Manual Metodológico',
    driveUrl: 'https://drive.google.com/file/d/1U3KIQTcMIVrads_zUZGaApX-enYSrNGc/view?usp=sharing',
    ficha: 'Guía metodológica sobre Investigación-Acción Participativa (IAP), entrevistas participativas, problematización y evaluación comunitaria.'
  },
  {
    id: 'bib-3',
    titulo: 'Grupos Focales',
    autor: 'Maritza Montero',
    anio: 2009,
    eje: 'Metodologías de investigación cualitativa',
    tipo: 'Guía Metodológica',
    driveUrl: 'https://drive.google.com/file/d/1daTmnma8Xhfgg3W33oUT3QSS1ZwsddHe/view?usp=sharing',
    ficha: 'Herramientas prácticas y criterios epistemológicos para la conducción participativa de grupos focales en investigación comunitaria.'
  },
  {
    id: 'bib-4',
    titulo: 'La Autogestión como perspectiva de Cambio Social',
    autor: 'Alejandro Montero',
    anio: 2018,
    eje: 'Cambio y transformación social',
    tipo: 'Artículo / Ensayo',
    driveUrl: 'https://drive.google.com/file/d/1Q1nJHyLydAegGelCju7wkPA7NDTdYOMU/view?usp=sharing',
    ficha: 'Análisis psicosocial de los procesos autogestionarios como horizonte de emancipación, autonomía colectiva y transformación social.'
  },
  {
    id: 'bib-5',
    titulo: 'La Autogestión Social en la práctica comunitaria: Encuentros, resistencias y participación',
    autor: 'Alejandro Montero',
    anio: 2019,
    eje: 'Poder y participación',
    tipo: 'Artículo / Ensayo',
    driveUrl: 'https://drive.google.com/file/d/19OgjmMcLc53V2L6ZLnjNb8ARiO8bxEr6/view?usp=sharing',
    ficha: 'Reflexión sobre las dinámicas de participación, resistencias cotidianas y organización horizontal en experiencias comunitarias.'
  },
  {
    id: 'bib-6',
    titulo: 'Guía múltiple de la autogestión: un paseo por diferentes hilos de análisis',
    autor: 'Alejandra León',
    anio: 2020,
    eje: 'Cambio y transformación social',
    tipo: 'Guía de Análisis',
    driveUrl: 'https://docs.google.com/document/d/1wl3Qs6tR8mqdlrBcFkgl8jYcv07MtUtx/edit?usp=sharing&ouid=112994861493335200202&rtpof=true&sd=true',
    ficha: 'Recorrido conceptual y práctico por las múltiples dimensiones políticas, organizativas y subjetivas de la autogestión.'
  },
  {
    id: 'bib-7',
    titulo: 'El trueque constructivo: buscando formas respetuosas de trabajo con prácticas contrahegemónicas',
    autor: 'Alejandra León',
    anio: 2020,
    eje: 'Cambio y transformación social',
    tipo: 'Artículo / Ensayo',
    driveUrl: 'https://drive.google.com/file/d/1UD1UL01-3pxbByVY5wyng3SKaZFotoMS/view?usp=sharing',
    ficha: 'Propuesta metodológica y ética de reciprocidad para el acompañamiento respetuoso junto a colectivos y prácticas contrahegemónicas.'
  },
  {
    id: 'bib-8',
    titulo: 'Psicología Social de redes sociales para la autogestión. Un estudio de casos con minorías libertarias en República Dominicana',
    autor: 'Omar Bautista González',
    anio: 2019,
    eje: 'Movimientos sociales',
    tipo: 'Investigación / Estudio de Caso',
    driveUrl: 'https://drive.google.com/file/d/1SiuE1LtuNxdY1SgFzSJezn5D2ebf_TOe/view?usp=sharing',
    ficha: 'Estudio sobre articulación en redes, acción colectiva y procesos autogestionarios en colectivos libertarios del Caribe.'
  },
  {
    id: 'bib-9',
    titulo: 'Las producciones narrativas como metodología de investigación feminista en Psicología Social Crítica: Tensiones y desafíos',
    autor: 'Lelya Troncoso Pérez, Caterine Galaz Valderrama y Catalina Álvarez',
    anio: 2017,
    eje: 'Género y sexualidad',
    tipo: 'Artículo Científico',
    driveUrl: 'https://drive.google.com/file/d/1IXhieAe0aT1--YhWap0cvyiqjkeHRI8C/view?usp=sharing',
    ficha: 'Aportes epistemológicos de las producciones narrativas feministas para cuestionar la autoridad autoral y co-construir saberes situados.'
  },
  {
    id: 'bib-10',
    titulo: 'Feminist Critical Discourse Analysis: Articulating a Feminist Discourse Praxis',
    autor: 'Michelle Lazar',
    anio: 2007,
    eje: 'Género y sexualidad',
    tipo: 'Artículo Científico',
    driveUrl: 'https://drive.google.com/file/d/170ir8M7-Y91sbx81qIWe_OiB16wQ1IJj/view?usp=sharing',
    ficha: 'Marco teórico y analítico del Análisis Crítico del Discurso Feminista orientado a visibilizar relaciones de poder e ideologías de género.'
  },
  {
    id: 'bib-11',
    titulo: 'El análisis del discurso y la identificación de los repertorios interpretativos',
    autor: 'Margaret Wetherell y Jonathan Potter',
    anio: 1996,
    eje: 'Metodologías de investigación cualitativa',
    tipo: 'Capítulo Metodológico',
    driveUrl: 'https://drive.google.com/file/d/1SC4ZveuQu2PvSxIjFD50zDZvnBvNEEwz/view?usp=sharing',
    ficha: 'Texto clásico de la psicología discursiva sobre variabilidad discursiva, función del lenguaje y repertorios interpretativos.'
  },
];














