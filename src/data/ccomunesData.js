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
    linkedin: 'https://www.linkedin.com/in/ccomunes/',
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
    { nombre: 'LinkedIn', usuario: '/in/ccomunes', url: 'https://www.linkedin.com/in/ccomunes/', tag: 'Red profesional e institucional' },
  ],
};

export const ESTRUCTURA_ORGANIZATIVA = [
  {
    id: 'eq-1',
    nombre: 'Benjamín Ronaldo Bazán Joaquín',
    cargo: 'Presidente · Responsable de Formación',
    categoria: 'Consejo Directivo · Asociado Fundador',
    area: 'Presidencia y Área de Formación (Art. 3 inc. a y Art. 31)',
    formacion: 'Bachiller en Psicología (UNMSM) · Especialista de fortalecimiento de capacidades (SENAJU)',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-2.jpeg`,
    bio: 'Psicólogo Social-Comunitario por la UNMSM con experiencia en gestión de proyectos sociales, medios de vida, investigación cualitativa y estudios del fenómeno religioso. Especialista de fortalecimiento de capacidades en la Secretaría Nacional de la Juventud (SENAJU). Ha liderado monitoreo, evaluación y operaciones en proyectos de reinserción juvenil (CEVCRI: RENACER y S.E.R.), medios de vida y emprendimiento juvenil en Lima y Áncash (World Vision Perú), evaluación educativa (Fundación Augusto N. Wiese) y coordinación en CERSEU-UNMSM. Autor en Migraciones Internacionales (2023).'
  },
  {
    id: 'eq-2',
    nombre: 'Jesús Alberto Jiménez Javeliano',
    cargo: 'Vicepresidente · Responsable de Proyectos',
    categoria: 'Consejo Directivo · Asociado Fundador',
    area: 'Vicepresidencia y Área de Proyectos Sociales (Art. 3 inc. d y Art. 32)',
    formacion: 'Psicólogo (UNMSM) · Egresado de Maestría en Política Social (UNMSM) y Neurociencias (UNMSM/UPCH) · Desarrollo de Software (ISIL)',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-3.jpeg`,
    bio: 'Psicólogo social-comunitario, analista de datos y desarrollador de software especializado en formulación, monitoreo, evaluación y gestión de bases de datos (MEL) para proyectos sociales. Responsable MEL y asesor psicológico en Alternativa (desde 2015), consultor en World Vision Perú, ex pasante en Oxfam Quebec (Canadá) y miembro del Grupo de Educación para la Paz y Convivencia del CEAAL. Autor de "La concepción anarquista de lo político y sus implicancias para la psicología política".'
  },
  {
    id: 'eq-3',
    nombre: 'Kevin Rodrigo Sifuentes Castro',
    cargo: 'Secretario · Responsable de Incidencia',
    categoria: 'Consejo Directivo · Asociado Fundador',
    area: 'Secretaría Institucional e Incidencia Pública (Art. 3 inc. b y Art. 33)',
    formacion: 'Psicología Social-Comunitaria · Gestión Orgánica e Incidencia Pública',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-1.jpeg`,
    bio: 'Secretario del Consejo Directivo (2026) y Asociado Fundador de CCOMUNES. Conduce la gestión administrativa, actas y registro institucional de la Asociación conforme al Estatuto, y lidera la línea de incidencia pública, articulación con actores territoriales y seguimiento de propuestas normativas y comunitarias.'
  },
  {
    id: 'eq-4',
    nombre: 'Dino Isaac Estrada Flores',
    cargo: 'Tesorero · Responsable de Investigación',
    categoria: 'Consejo Directivo · Asociado Fundador',
    area: 'Tesorería y Área de Investigación Científica (Art. 3 inc. b y Art. 34)',
    formacion: 'Doctorando en Antropología Médica (CIESAS México — CONAHCYT) · Mg. Informática Biomédica (UPCH — CONCYTEC) · Psicólogo (UNMSM)',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-6.jpeg`,
    bio: 'Psicólogo social, docente investigador y especialista en análisis sociocultural de la salud. Coordinador en Sindemia – Salud, Cultura y Sociedad y docente de posgrado y pregrado en metodología de investigación, estadística, epidemiología y salud pública (UARM, UNSA, UCSUR, Continental, UTP, UNMSM). Lidera proyectos interdisciplinarios cualitativos y cuantitativos en salud mental comunitaria, padecimiento, participación social y políticas públicas.'
  },
  {
    id: 'eq-5',
    nombre: 'Cristhian Mescua Elescano',
    cargo: 'Asociado Fundador · Responsable de Consultorías',
    categoria: 'Asociado Fundador · Área Técnica',
    area: 'Consultorías, Diagnósticos y Evaluación Comunitaria (Art. 3 inc. d)',
    formacion: 'Psicólogo Social (UNMSM) · Diplomado en Proyectos Sociales (PUCP)',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-8.jpeg`,
    bio: 'Psicólogo social-comunitario y coordinador de proyectos de desarrollo en Cusco, Loreto y Lima Metropolitana. Coordinador de proyectos en Plan International Perú (iniciativas contra la discriminación), ex jefe y coordinador de proyectos en Handicap International – Humanity & Inclusion, Fondazione L’Albero della Vita y World Vision Perú (2019–2023), además de consultor en fortalecimiento de ollas comunes (DVV International) y facilitador en Alternativa.'
  },
  {
    id: 'eq-6',
    nombre: 'Diva Endrina Castillo Calixto',
    cargo: 'Asociada Fundadora · Investigación y Acción Comunitaria',
    categoria: 'Asociada Fundadora',
    area: 'Protección de Niñez, Participación Juvenil y Salud Mental Comunitaria',
    formacion: 'Psicóloga Social-Comunitaria (UNMSM)',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-4.jpeg`,
    bio: 'Psicóloga social-comunitaria orientada al protagonismo de niñas, niños y adolescentes (NNA), protección escolar y prevención de violencia basada en género. Especialista UNV en Protección de NNA en escuelas con UNICEF Perú (Ucayali), especialista en incidencia juvenil gubernamental en Plan International Perú (Cusco), facilitadora de bienestar infantil en World Vision Perú (Huancavelica), especialista de convivencia escolar (UGEL Purús) y profesional psicosocial en Alternativa, DYA y RET International.'
  },
  {
    id: 'eq-7',
    nombre: 'Yusara Cóndor Carrillo',
    cargo: 'Sistematización de Experiencias y Formación Comunitaria',
    categoria: 'Equipo Institucional',
    area: 'Desarrollo Comunitario, Salud Pública y Pedagogía Participativa',
    formacion: 'Psicóloga Social-Comunitaria (UNMSM) · Etnografía y Cartografía Social (Universidad de la República, Uruguay)',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-7.jpeg`,
    bio: 'Especialista en desarrollo comunitario y salud pública con experiencia con diversos grupos etarios y contextos territoriales. Se desempeñó como Especialista Comunitaria en CRESER (2019–2025). Coautora de la sistematización de la I Escuela de Verano de Psicología Social Comunitaria de CCOMUNES y ponente en el evento conmemorativo del 10.º Aniversario en la UNMSM.'
  },
  {
    id: 'eq-8',
    nombre: 'Hernán Eduardo Quiroz López',
    cargo: 'Articulación Territorial y Redes Comunitarias',
    categoria: 'Equipo Institucional',
    area: 'Trabajo Comunitario Territorial, Salud Mental y Facilitación Participativa',
    formacion: 'Bachiller en Psicología Comunitaria (UNMSM)',
    foto: `${import.meta.env.BASE_URL}equipo/integrante-5.jpeg`,
    bio: 'Psicólogo comunitario con trabajo territorial sostenido en la Amazonía peruana (Pucallpa, Ucayali). Facilitador comunitario en el Proyecto Jakon Nete (fortalecimiento de capacidades familiares y barriales en La Hoyada, Pucallpa), relacionista comunitario en ONG CRESER, y supervisor y facilitador en el proyecto RevelArte – Ucayali y en la Encuesta Nacional Especializada en Salud Mental.'
  }
];

export const EQUIPO_SEED = ESTRUCTURA_ORGANIZATIVA;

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
  {
    "id": "bib-12",
    "titulo": "Psicología Comunitaria y Políticas Sociales. Reflexiones y Experiencias",
    "autor": "Jaime Alfaro, Alipio Sánchez y Alba Zambrano (Comps.)",
    "anio": 2012,
    "eje": "Poder y participación",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1kPfrwk3zU-FftzFEEycM7Kb4zLik38x-/view?usp=sharing",
    "ficha": "Compilación iberoamericana que analiza las tensiones, articulaciones y desafíos metodológicos entre la intervención psicosocial comunitaria y el diseño de políticas públicas."
  },
  {
    "id": "bib-13",
    "titulo": "Cómo elaborar un proyecto. Guía para diseñar proyectos sociales y culturales",
    "autor": "Ezequiel Ander-Egg y María José Aguilar Idáñez",
    "anio": 2005,
    "eje": "Cambio y transformación social",
    "tipo": "Manual Metodológico",
    "driveUrl": "https://drive.google.com/file/d/1a49NqiYso7HY18d8Pj-Z2rn0nwujTqLc/view?usp=sharing",
    "ficha": "Guía clásica y operativa con pautas paso a paso para formular, estructurar, presupuestar y evaluar proyectos de intervención social y cultural."
  },
  {
    "id": "bib-14",
    "titulo": "Guía de diseño de proyectos sociales comunitarios bajo el enfoque del marco lógico (Compendio de conceptos esenciales y aplicaciones)",
    "autor": "Marco Crespo Alcocer",
    "anio": 2011,
    "eje": "Poder y participación",
    "tipo": "Guía Metodológica",
    "driveUrl": "https://drive.google.com/file/d/1ZW5cACMuSPKRk15iZeW_9tLOkjdWVj-p/view?usp=sharing",
    "ficha": "Compendio técnico sobre el Enfoque del Marco Lógico aplicado a iniciativas comunitarias: árbol de problemas, matriz de indicadores y medios de verificación."
  },
  {
    "id": "bib-15",
    "titulo": "Salud Mental Comunitaria en el Perú: Aportes temáticos para el trabajo con poblaciones",
    "autor": "Grupo de Trabajo de Salud Mental de la Coordinadora Nacional de Derechos Humanos (CNDDHH)",
    "anio": 2006,
    "eje": "Salud mental comunitaria",
    "tipo": "Guía Metodológica",
    "driveUrl": "https://drive.google.com/file/d/1bgtLddjM5-453rew7zvGgSE9ROMi_oo2/view?usp=sharing",
    "ficha": "Aportes interdisciplinarios desde los derechos humanos y la experiencia peruana para el acompañamiento psicosocial en comunidades afectadas por violencia y exclusión."
  },
  {
    "id": "bib-16",
    "titulo": "80 Herramientas para el Desarrollo Participativo. Diagnóstico, Planificación, Monitoreo y Evaluación",
    "autor": "Frans Geilfus",
    "anio": 2002,
    "eje": "Metodologías de investigación cualitativa",
    "tipo": "Manual Metodológico",
    "driveUrl": "https://drive.google.com/file/d/1ncYcnYP6ZxTHmXcWkh5EzMw_itx6VrTR/view?usp=sharing",
    "ficha": "Repertorio práctico de técnicas dinámicas y visuales de Investigación-Acción Participativa (IAP) para facilitar diagnósticos y planificación con comunidades."
  },
  {
    "id": "bib-17",
    "titulo": "Metodología y Práctica del Desarrollo de la Comunidad. Tomo 1: ¿Qué es el desarrollo de la comunidad?",
    "autor": "Ezequiel Ander-Egg",
    "anio": 2003,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1IAt-jenZiXqKafxofIETvpvkDzo0XkNH/view?usp=sharing",
    "ficha": "Primer volumen dedicado a los fundamentos históricos, conceptuales e ideológicos del desarrollo comunitario y la participación popular."
  },
  {
    "id": "bib-18",
    "titulo": "Metodología y Práctica del Desarrollo de la Comunidad. Tomo 2: El método del desarrollo de la comunidad",
    "autor": "Ezequiel Ander-Egg",
    "anio": 2003,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Manual Metodológico",
    "driveUrl": "https://drive.google.com/file/d/1fQS6jBMW6UMvgnECpeGwDRV2fyZcrPOe/view?usp=sharing",
    "ficha": "Segundo volumen centrado en las fases operativas del trabajo comunitario: investigación preliminar, diagnóstico participativo, programación y ejecución."
  },
  {
    "id": "bib-19",
    "titulo": "Herramientas para el análisis de las desigualdades y del efecto redistributivo de las políticas públicas",
    "autor": "Bernardo Atuesta, Xavier Mancero y Varinia Tromben (CEPAL)",
    "anio": 2018,
    "eje": "Poder y participación",
    "tipo": "Guía de Análisis",
    "driveUrl": "https://drive.google.com/file/d/1nUSxpkHDQGcQkQjFAxhykbNNGTB_gLzN/view?usp=sharing",
    "ficha": "Manual de la CEPAL que sistematiza indicadores estadísticos y metodologías para medir la desigualdad socioeconómica y el impacto redistributivo del gasto social."
  },
  {
    "id": "bib-20",
    "titulo": "Ten Steps to a Results-Based Monitoring and Evaluation System: A Handbook for Development Practitioners",
    "autor": "Jody Zall Kusek y Ray C. Rist (Banco Mundial)",
    "anio": 2004,
    "eje": "Cambio y transformación social",
    "tipo": "Manual Metodológico",
    "driveUrl": "https://drive.google.com/file/d/199xcFhPVGazUDNLGKyg_fzQ0TGSv_PIC/view?usp=sharing",
    "ficha": "Guía de referencia internacional para diseñar, implementar y sostener sistemas de seguimiento y evaluación orientados a resultados en programas de desarrollo."
  },
  {
    "id": "bib-21",
    "titulo": "Desarrollo y Libertad",
    "autor": "Amartya Sen",
    "anio": 2000,
    "eje": "Cambio y transformación social",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1K67OEXQs0TSasbenGEYWxr3eDqpKacBO/view?usp=sharing",
    "ficha": "Obra fundamental del Premio Nobel de Economía que redefine el desarrollo humano como la expansión de las capacidades y libertades reales de las personas."
  },
  {
    "id": "bib-22",
    "titulo": "Evaluation: A Systematic Approach",
    "autor": "Peter H. Rossi, Mark W. Lipsey y Gary T. Henry",
    "anio": 2019,
    "eje": "Cambio y transformación social",
    "tipo": "Manual Metodológico",
    "driveUrl": "https://drive.google.com/file/d/1hsK11jdFy4f3OYZLJ_S2CN99_ULp-t8v/view?usp=sharing",
    "ficha": "Tratado integral sobre evaluación de programas sociales: evaluación de necesidades, teoría del programa, implementación, impacto y eficiencia."
  },
  {
    "id": "bib-23",
    "titulo": "Who Counts Reality? Participatory Monitoring and Evaluation: A Literature Review",
    "autor": "Marisol Estrella y John Gaventa (IDS)",
    "anio": 1998,
    "eje": "Metodologías de investigación cualitativa",
    "tipo": "Artículo Científico",
    "driveUrl": "https://drive.google.com/file/d/1QBVQZnRGLFGbqhITFT35vcQzP_WfeHxQ/view?usp=sharing",
    "ficha": "Revisión crítica sobre el monitoreo y evaluación participativos, explorando cómo involucrar a actores locales en la definición de indicadores de cambio social."
  },
  {
    "id": "bib-24",
    "titulo": "Impact Evaluation in Practice (2nd Edition)",
    "autor": "Paul J. Gertler, Sebastian Martinez, Patrick Premand, Laura B. Rawlings y Christel M. J. Vermeersch",
    "anio": 2016,
    "eje": "Cambio y transformación social",
    "tipo": "Manual Metodológico",
    "driveUrl": "https://drive.google.com/file/d/19yGoRZR9JmA8jx_FQTmrlOeSYuQQb1fH/view?usp=sharing",
    "ficha": "Guía accesible del Banco Mundial sobre métodos experimentales y cuasiexperimentales para medir el impacto causal de políticas y programas sociales."
  },
  {
    "id": "bib-25",
    "titulo": "Diez pasos hacia un sistema de seguimiento y evaluación basado en resultados",
    "autor": "Jody Zall Kusek y Ray C. Rist",
    "anio": 2005,
    "eje": "Cambio y transformación social",
    "tipo": "Manual Metodológico",
    "driveUrl": "https://drive.google.com/file/d/1LPyBb45La3udZxwajj4y3CMGwSkpU4ks/view?usp=sharing",
    "ficha": "Edición en español del manual sobre construcción de líneas base, selección de indicadores de desempeño y gestión de resultados en proyectos sociales."
  },
  {
    "id": "bib-26",
    "titulo": "Informe de la Comisión sobre la Medición del Desarrollo Económico y del Progreso Social",
    "autor": "Joseph E. Stiglitz, Amartya Sen y Jean-Paul Fitoussi",
    "anio": 2009,
    "eje": "Cambio y transformación social",
    "tipo": "Guía de Análisis",
    "driveUrl": "https://drive.google.com/file/d/1bUpZB7nJjmfRZ31IfLYsqlewjPEhKR7i/view?usp=sharing",
    "ficha": "Informe que cuestiona las limitaciones del PBI como indicador único y propone métricas multidimensionales centradas en el bienestar social y la sostenibilidad."
  },
  {
    "id": "bib-27",
    "titulo": "Psicología Colectiva",
    "autor": "Charles Blondel",
    "anio": 1928,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1k53or75tzFFGCpEyzgQrtkX16EZk85M0/view?usp=sharing",
    "ficha": "Obra clásica de la tradición francesa que examina la influencia de los marcos colectivos y culturales sobre la percepción, la memoria y la vida afectiva."
  },
  {
    "id": "bib-28",
    "titulo": "Social Consciousness",
    "autor": "Charles Horton Cooley",
    "anio": 1907,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Artículo Científico",
    "driveUrl": "https://drive.google.com/file/d/1pry6h71SFOarvNRk6RTkihMKvQtEWcU7/view?usp=sharing",
    "ficha": "Texto fundacional del interaccionismo temprano sobre la inseparabilidad entre la conciencia individual, el yo espejo y la conciencia social."
  },
  {
    "id": "bib-29",
    "titulo": "Représentations individuelles et représentations collectives",
    "autor": "Émile Durkheim",
    "anio": 1898,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Artículo / Ensayo",
    "driveUrl": "https://drive.google.com/file/d/1PwfQQCmpjYeFIPd5i-S8alQLoiDi4H5_/view?usp=sharing",
    "ficha": "Ensayo seminal de la sociología y psicología colectiva que distingue las representaciones colectivas como hechos sociales irreductibles a la psicología individual."
  },
  {
    "id": "bib-30",
    "titulo": "La Psychologie Collective",
    "autor": "Maurice Halbwachs",
    "anio": 1938,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1ni78A3hn5n5Yh60RNVYkITboQUwsyMTI/view?usp=sharing",
    "ficha": "Síntesis teórica sobre el objeto y alcance de la psicología colectiva en diálogo con la sociología durkheimiana y los procesos mentales sociales."
  },
  {
    "id": "bib-31",
    "titulo": "Psychologie de l'anarchiste-socialiste",
    "autor": "Augustin Hamon",
    "anio": 1895,
    "eje": "Movimientos sociales",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/18-PW7UR3UfS28evhZb_NKHLDFrWVgrb8/view?usp=sharing",
    "ficha": "Estudio empírico pionero de finales del siglo XIX sobre los rasgos psicosociales, motivaciones y valores de militantes libertarios y socialistas."
  },
  {
    "id": "bib-32",
    "titulo": "Psicología de las masas",
    "autor": "Gustave Le Bon",
    "anio": 1895,
    "eje": "Movimientos sociales",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1LvfctPJuYQSH9eoxU4oZe6wzpeKwin7k/view?usp=sharing",
    "ficha": "Texto histórico sobre el comportamiento de las multitudes, el contagio emocional y la sugestión colectiva que marcó los debates iniciales de la psicología social."
  },
  {
    "id": "bib-33",
    "titulo": "An Introduction to Social Psychology",
    "autor": "William McDougall",
    "anio": 1908,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1MPDP6jB2V3P5Y3RZ38NulsocRxhBDZ0z/view?usp=sharing",
    "ficha": "Uno de los dos primeros manuales publicados con el título de Psicología Social, articulado desde una teoría evolucionista de los instintos y tendencias."
  },
  {
    "id": "bib-34",
    "titulo": "Essays in Social Psychology",
    "autor": "George Herbert Mead",
    "anio": 2001,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/11UDXkMYtQ7PpliwhAKo_Kwf_VDQ5QCO3/view?usp=sharing",
    "ficha": "Selección de ensayos clave del padre del interaccionismo simbólico sobre la génesis social del self, el lenguaje, los gestos y la mente."
  },
  {
    "id": "bib-35",
    "titulo": "El alma de la muchedumbre",
    "autor": "Pasquale (Pascual) Rossi",
    "anio": 1898,
    "eje": "Movimientos sociales",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1XpJ_R-YIW-Tj3lpEbn8sv0VTs7MrhWrn/view?usp=sharing",
    "ficha": "Obra de la escuela italiana de psicología colectiva que ofrece una lectura menos patologizante de las multitudes y analiza su potencial educativo y social."
  },
  {
    "id": "bib-36",
    "titulo": "La muchedumbre delincuente. Ensayo de Psicología Colectiva",
    "autor": "Escipión (Scipio) Sighele",
    "anio": 1891,
    "eje": "Movimientos sociales",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1-niW2gpzrr6b0gETxpoW5gPQLAkGukv2/view?usp=sharing",
    "ficha": "Tratado fundacional de la criminología y psicología colectiva italiana sobre la responsabilidad penal y los mecanismos de sugestión en las masas."
  },
  {
    "id": "bib-37",
    "titulo": "The Dynamogenic Factors in Pacemaking and Competition",
    "autor": "Norman Triplett",
    "anio": 1898,
    "eje": "Poder y participación",
    "tipo": "Artículo Científico",
    "driveUrl": "https://drive.google.com/file/d/16JXGbq1j_11RoBEC69dxRk7CrYueRkBq/view?usp=sharing",
    "ficha": "Considerado el primer estudio experimental en psicología social, centrado en el fenómeno de facilitación social mediante el rendimiento en ciclismo."
  },
  {
    "id": "bib-38",
    "titulo": "Elementos de psicología de los pueblos",
    "autor": "Wilhelm Wundt",
    "anio": 1912,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1JG39VUmXYkB6ghpRDXMU-sFgp3r3zW0x/view?usp=sharing",
    "ficha": "Síntesis de la Völkerpsychologie wundtiana enfocada en el estudio histórico-cultural del lenguaje, los mitos, las costumbres y las producciones colectivas."
  },
  {
    "id": "bib-39",
    "titulo": "Social Learning Theory",
    "autor": "Albert Bandura",
    "anio": 1977,
    "eje": "Poder y participación",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1BhdXeN-dZV2NoBwG6A0kcvA-FwT8FlQf/view?usp=sharing",
    "ficha": "Formulación sistemática del aprendizaje observacional, el modelado, la autorregulación y el determinismo recíproco entre conducta, cognición y entorno."
  },
  {
    "id": "bib-40",
    "titulo": "50 experimentos imprescindibles para entender la Psicología Social",
    "autor": "Armando Rodríguez, José F. Morales, Naira Delgado y Verónica Betancor (Coords.)",
    "anio": 2016,
    "eje": "Poder y participación",
    "tipo": "Guía de Análisis",
    "driveUrl": "https://drive.google.com/file/d/16ADFUP9ufVYX4HGytE9Genwd0gvPnV01/view?usp=sharing",
    "ficha": "Recorrido riguroso y accesible por cincuenta investigaciones empíricas clásicas y contemporáneas sobre conformidad, prejuicio, altruismo e influencia social."
  },
  {
    "id": "bib-41",
    "titulo": "Effects of Group Pressure upon the Modification and Distortion of Judgments",
    "autor": "Solomon E. Asch",
    "anio": 1951,
    "eje": "Poder y participación",
    "tipo": "Artículo Científico",
    "driveUrl": "https://drive.google.com/file/d/1c41b36vkHXXuySpKJxUdktmCZ0wYpAxo/view?usp=sharing",
    "ficha": "Investigación experimental clásica sobre la conformidad grupal y cómo la presión mayoritaria influye en los juicios perceptivos individuales."
  },
  {
    "id": "bib-42",
    "titulo": "A Theory of Cognitive Dissonance",
    "autor": "Leon Festinger",
    "anio": 1957,
    "eje": "Poder y participación",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1_KkWYYd6dWIISasOggOtwas-yfX5xtcT/view?usp=sharing",
    "ficha": "Obra seminal que presenta la teoría de la disonancia cognitiva y las estrategias psicológicas empleadas para reducir la incoherencia entre creencias y actos."
  },
  {
    "id": "bib-43",
    "titulo": "Cinco tradiciones en la psicología social",
    "autor": "Amalio Blanco",
    "anio": 1988,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/12g4Jrq3qYrq8i6EbCsHNCsKM5WwbI4iG/view?usp=sharing",
    "ficha": "Análisis epistemológico e histórico de las cinco grandes corrientes teóricas de la disciplina: grupal, individualista, institucional, lewiniana e histórica."
  },
  {
    "id": "bib-44",
    "titulo": "El efecto Lucifer. El porqué de la maldad",
    "autor": "Philip Zimbardo",
    "anio": 2008,
    "eje": "Poder y participación",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1mKwYgtNcvXRItOk6AH8ZsJCgR9viMmVN/view?usp=sharing",
    "ficha": "Análisis situacional y sistémico sobre cómo los contextos institucionales, roles y dinámicas de poder transforman la conducta humana, partiendo del experimento de Stanford."
  },
  {
    "id": "bib-45",
    "titulo": "Obediencia a la autoridad. El experimento Milgram",
    "autor": "Stanley Milgram",
    "anio": 1974,
    "eje": "Poder y participación",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1H2XsivbLpGOsPOFa99K46XxKmWtax1Iz/view?usp=sharing",
    "ficha": "Relato completo y análisis teórico de los experimentos de Yale sobre la sumisión ante la autoridad legítima y los conflictos morales de los participantes."
  },
  {
    "id": "bib-46",
    "titulo": "La memoria colectiva",
    "autor": "Maurice Halbwachs",
    "anio": 1950,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1eb67uoyTxAY27tZ_j0Fsh_JBr7u2hkH7/view?usp=sharing",
    "ficha": "Obra póstuma fundamental que demuestra cómo los recuerdos individuales se reconstruyen siempre dentro de marcos sociales, grupales y espaciales."
  },
  {
    "id": "bib-47",
    "titulo": "Psicología Social V",
    "autor": "Ignacio Martín-Baró",
    "anio": 1989,
    "eje": "Poder y participación",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1AqSrONZmyeAmtDrzH8X_we8uNrTnSj_n/view?usp=sharing",
    "ficha": "Texto de la serie elaborada en la UCA de El Salvador que aborda procesos grupales, poder, liderazgo y acción política desde la psicología de la liberación."
  },
  {
    "id": "bib-48",
    "titulo": "Introducción a la Psicología Social",
    "autor": "Serge Moscovici",
    "anio": 1972,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1_bq-gWGL9pKVebxkgGU3nNaqUBndBN9I/view?usp=sharing",
    "ficha": "Obra de referencia de la escuela europea que articula la teoría de las representaciones sociales, la influencia minoritaria y la lectura ternaria de lo social."
  },
  {
    "id": "bib-49",
    "titulo": "Studies in Psychology: The Collective and the Individual",
    "autor": "Arthur (Anastas) V. Petrovsky",
    "anio": 1985,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1XIiNHqjjedasEUtCBtKFEmg02etbB9Y-/view?usp=sharing",
    "ficha": "Aporte de la psicología histórico-cultural soviética sobre la mediación de la actividad conjunta en la formación de los colectivos y la personalidad."
  },
  {
    "id": "bib-50",
    "titulo": "The Psychology of Radical Social Change: From Rage to Revolution",
    "autor": "Brady Wagoner, Fathali M. Moghaddam y Jaan Valsiner (Eds.)",
    "anio": 2018,
    "eje": "Movimientos sociales",
    "tipo": "Libro Clásico",
    "driveUrl": "https://drive.google.com/file/d/1BL0Q-1lh0QoQPRr8LqQDsYKBi_bveKAT/view?usp=sharing",
    "ficha": "Análisis psicosocial y cultural de los movimientos de protesta, las revoluciones y las dinámicas de transformación social radical."
  },
  {
    "id": "bib-51",
    "titulo": "Conscience individuelle et esprit collectif",
    "autor": "Maurice Halbwachs",
    "anio": 1939,
    "eje": "Comunidad y sentido de comunidad",
    "tipo": "Artículo Científico",
    "driveUrl": "https://drive.google.com/file/d/1UEQQeffvdH5OZk6D52bZ_F8rSFNPqBpw/view?usp=sharing",
    "ficha": "Ensayo publicado en American Journal of Sociology donde Halbwachs precisa la relación dialéctica entre la conciencia individual y los marcos colectivos."
  },
  {
    "id": "bib-52",
    "titulo": "Psicología Comunitaria: entre las prácticas de captura y las aperturas prometedoras",
    "autor": "Alicia Rodríguez, Alejandra León, Marcela Parra y Marisela Montenegro",
    "anio": 2018,
    "eje": "Cambio y transformación social",
    "tipo": "Artículo / Ensayo",
    "driveUrl": "https://drive.google.com/file/d/1EFnRKDIp-tG3zJ_jSWmA9i_qJ-YiyVBA/view?usp=sharing",
    "ficha": "Reflexión crítica latinoamericana sobre la institucionalización de la psicología comunitaria, sus riesgos de cooptación tecnocrática y sus horizontes emancipadores."
  },
  {
    "id": "bib-53",
    "titulo": "Constructing Alternatives: Envisioning a Critical Psychology of Prefigurative Politics",
    "autor": "Carlie D. Trott",
    "anio": 2016,
    "eje": "Cambio y transformación social",
    "tipo": "Artículo Científico",
    "driveUrl": "https://drive.google.com/file/d/1GhjUuw6pVljxBN3CulCvv9MNKv_LHiq4/view?usp=sharing",
    "ficha": "Propuesta de una psicología crítica orientada a las políticas prefigurativas, examinando cómo los colectivos construyen alternativas sociales en el presente."
  },
];

export const OBSERVATORIO_SEED = [
  // --- INICIATIVAS FORMATIVAS Y ENCUENTROS (CADA JORNADA POR SEPARADO) ---
  {
    id: 'obs-j1',
    nombre: 'I Jornada de Psicología Social Comunitaria',
    ubicacion: 'Facultad de Psicología, UNMSM · Cercado de Lima',
    departamento: 'Lima',
    tipo: 'Iniciativa Formativa / Encuentro',
    periodo: '2016',
    lat: -12.0558,
    lng: -77.0844,
    articulacion: 'Estudiantes, egresados y colectivos comunitarios en UNMSM',
    descripcion: 'Primer espacio de encuentro abierto orientado al intercambio de experiencias de trabajo territorial, problematización de la psicología tradicional y diálogo con actores comunitarios en Lima.'
  },
  {
    id: 'obs-j2',
    nombre: 'II Jornada de Psicología Social Comunitaria',
    ubicacion: 'Facultad de Psicología, UNMSM · Cercado de Lima',
    departamento: 'Lima',
    tipo: 'Iniciativa Formativa / Encuentro',
    periodo: 'Noviembre 2017',
    lat: -12.0553,
    lng: -77.0849,
    articulacion: 'Organizaciones sociales, docentes y equipos de salud mental comunitaria',
    descripcion: 'Segundo encuentro académico-comunitario (9 al 11 de noviembre de 2017) con mesas de diálogo sobre salud mental comunitaria, educación popular y sistematización de intervenciones.'
  },
  {
    id: 'obs-ev1',
    nombre: 'I Escuela de Verano en Psicología Social Comunitaria e IAP',
    ubicacion: 'Facultad de Psicología, UNMSM · Cercado de Lima',
    departamento: 'Lima',
    tipo: 'Iniciativa Formativa / Encuentro',
    periodo: 'Enero 2019',
    lat: -12.0564,
    lng: -77.0836,
    articulacion: 'UNMSM · Universidad de la República (Uruguay) · Ecosad',
    descripcion: 'Proceso formativo intensivo (14 al 18 de enero de 2019) centrado en historia y memoria de la Investigación-Acción Participativa (IAP), cartografía social y metodologías participativas.'
  },
  {
    id: 'obs-ev2027',
    nombre: 'Escuela de Verano 2027 en Psicología Social Comunitaria (Modalidad Virtual)',
    ubicacion: 'Sede Legal Pueblo Libre (Av. Jaime Herrera Ardiles 337) · Modalidad Virtual Nacional',
    departamento: 'Lima',
    tipo: 'Iniciativa Formativa / Encuentro',
    periodo: '2027 (Programada)',
    lat: -12.0768,
    lng: -77.0631,
    articulacion: 'CCOMUNES · Red Nacional de Estudiantes, Egresados y Organizaciones Comunitarias',
    descripcion: 'Edición virtual de alcance nacional con sede institucional en Pueblo Libre, orientada a metodologías participativas, salud mental comunitaria y sistematización de praxis territorial en el Perú.'
  },

  // --- CENTROS DE SALUD MENTAL COMUNITARIA (CADA CSMC POR SEPARADO) ---
  {
    id: 'obs-csmc-1',
    nombre: 'CSMC Universitario San Marcos',
    ubicacion: 'Ciudad Universitaria UNMSM · Cercado de Lima',
    departamento: 'Lima',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -12.0585,
    lng: -77.0812,
    articulacion: 'MINSA · DIRIS Lima Centro · UNMSM',
    descripcion: 'Centro de Salud Mental Comunitaria articulado al entorno universitario y vecinal del Cercado de Lima, enfocado en atención ambulatoria especializada y trabajo comunitario.'
  },
  {
    id: 'obs-csmc-2',
    nombre: 'CSMC Honorio Delgado',
    ubicacion: 'Pueblo Libre · Lima',
    departamento: 'Lima',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -12.0735,
    lng: -77.0620,
    articulacion: 'MINSA · DIRIS Lima Centro',
    descripcion: 'Establecimiento especializado de salud mental comunitaria con despliegue territorial en Pueblo Libre y articulación con redes locales de cuidado.'
  },
  {
    id: 'obs-csmc-3',
    nombre: 'CSMC Kawsay',
    ubicacion: 'Independencia · Lima',
    departamento: 'Lima',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -11.9922,
    lng: -77.0531,
    articulacion: 'MINSA · DIRIS Lima Norte · Organizaciones Vecinales',
    descripcion: 'Centro de Salud Mental Comunitaria de Lima Norte orientado al acompañamiento psicosocial, participación comunitaria y prevención de violencias en Independencia.'
  },
  {
    id: 'obs-csmc-4',
    nombre: 'CSMC Mirones Bajo',
    ubicacion: 'Mirones Bajo · Cercado de Lima',
    departamento: 'Lima',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -12.0436,
    lng: -77.0684,
    articulacion: 'MINSA · DIRIS Lima Centro · Comités Vecinales',
    descripcion: 'Dispositivo comunitario de salud mental con intervención territorial en barrios populares de la margen izquierda del río Rímac.'
  },
  {
    id: 'obs-csmc-5',
    nombre: 'CSMC El Agustino',
    ubicacion: 'El Agustino · Lima',
    departamento: 'Lima',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -12.0478,
    lng: -77.0012,
    articulacion: 'MINSA · DIRIS Lima Este · Redes Comunitarias',
    descripcion: 'Centro especializado de atención y rehabilitación psicosocial comunitaria con trabajo articulado junto a organizaciones sociales de El Agustino.'
  },
  {
    id: 'obs-csmc-6',
    nombre: 'CSMC Villa El Salvador',
    ubicacion: 'Villa El Salvador · Lima',
    departamento: 'Lima',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -12.2134,
    lng: -76.9372,
    articulacion: 'MINSA · DIRIS Lima Sur · Organizaciones Autogestionarias',
    descripcion: 'Centro de Salud Mental Comunitaria inserto en la tradición organizativa y autogestionaria de Villa El Salvador.'
  },
  {
    id: 'obs-csmc-7',
    nombre: 'CSMC Nuevo Perú',
    ubicacion: 'San Juan de Lurigancho · Lima',
    departamento: 'Lima',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -11.9645,
    lng: -76.9938,
    articulacion: 'MINSA · DIRIS Lima Centro · Redes de Cuidado SJL',
    descripcion: 'Dispositivo comunitario de salud mental en San Juan de Lurigancho dedicado a la atención integral y fortalecimiento de redes de soporte familiar y barrial.'
  },
  {
    id: 'obs-csmc-8',
    nombre: 'CSMC Coronel Portillo (Pucallpa)',
    ubicacion: 'Callería · Pucallpa, Ucayali',
    departamento: 'Ucayali',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -8.3825,
    lng: -74.5482,
    articulacion: 'DIRESA Ucayali · MINSA · Actores Comunitarios',
    descripcion: 'Centro de Salud Mental Comunitaria en Pucallpa orientado al abordaje psicosocial comunitario e intercultural en contexto urbano-amazónico.'
  },
  {
    id: 'obs-csmc-9',
    nombre: 'CSMC San Juan Bautista (Iquitos)',
    ubicacion: 'San Juan Bautista · Iquitos, Loreto',
    departamento: 'Loreto',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -3.7764,
    lng: -73.2842,
    articulacion: 'GERESA Loreto · MINSA · Organizaciones Barriales',
    descripcion: 'Dispositivo público de salud mental comunitaria en Iquitos con enfoque territorial y articulación con redes sociales locales.'
  },
  {
    id: 'obs-csmc-10',
    nombre: 'CSMC Cusco',
    ubicacion: 'Cusco · Provincia de Cusco',
    departamento: 'Cusco',
    tipo: 'Centro de Salud Mental Comunitaria (CSMC)',
    periodo: 'Activo',
    lat: -13.5245,
    lng: -71.9621,
    articulacion: 'GERESA Cusco · MINSA · Redes Comunitarias',
    descripcion: 'Centro especializado de salud mental comunitaria con enfoque intercultural y participación de organizaciones locales en Cusco.'
  },

  // --- ORGANIZACIONES COMUNITARIAS E INICIATIVAS TERRITORIALES RELEVANTES EN EL PAÍS ---
  {
    id: 'obs-org-1',
    nombre: 'Red de Ollas Comunes de Lima Metropolitana',
    ubicacion: 'San Juan de Lurigancho y distritos periféricos · Lima',
    departamento: 'Lima',
    tipo: 'Organización Comunitaria / Red Territorial',
    periodo: 'Activo',
    lat: -11.9852,
    lng: -77.0065,
    articulacion: 'Lideresas de Ollas Comunes · Redes de Seguridad Alimentaria',
    descripcion: 'Articulación autogestionaria de cientos de ollas comunes lideradas por mujeres que sostienen el derecho a la alimentación, el cuidado colectivo y la incidencia pública en Lima.'
  },
  {
    id: 'obs-org-2',
    nombre: 'Olla Común OSB 4 de Diciembre – Río Seco',
    ubicacion: 'Río Seco · Carabayllo, Lima',
    departamento: 'Lima',
    tipo: 'Organización Comunitaria / Red Territorial',
    periodo: 'Activo',
    lat: -11.8685,
    lng: -77.0241,
    articulacion: 'Organización Social de Base · Socios En Salud',
    descripcion: 'Iniciativa comunitaria autogestionada en la zona alta de Carabayllo que integra alimentación colectiva, mejora de infraestructura hídrica y energía limpia.'
  },
  {
    id: 'obs-org-3',
    nombre: 'Comités Comunitarios de Ollas Comunes de Independencia',
    ubicacion: 'Independencia · Lima',
    departamento: 'Lima',
    tipo: 'Organización Comunitaria / Red Territorial',
    periodo: 'Activo',
    lat: -11.9905,
    lng: -77.0545,
    articulacion: 'Organizaciones de Base · Alternativa · DVV International',
    descripcion: 'Redes barriales de mujeres organizadas en las laderas de Independencia para la gestión alimentaria, formación en economía solidaria y soporte mutuo.'
  },
  {
    id: 'obs-org-4',
    nombre: 'Organización Comunitaria y Proyecto Jakon Nete – La Hoyada',
    ubicacion: 'Sector La Hoyada · Callería, Pucallpa, Ucayali',
    departamento: 'Ucayali',
    tipo: 'Proyecto Comunitario Territorial',
    periodo: '2019 – 2025',
    lat: -8.3791,
    lng: -74.5539,
    articulacion: 'ONG CRESER · Familias y Líderes Barriales de La Hoyada',
    descripcion: 'Proceso territorial de fortalecimiento de capacidades familiares, salud mental comunitaria y participación vecinal en el sector La Hoyada de Pucallpa.'
  },
  {
    id: 'obs-org-5',
    nombre: 'Colectivo de Arte Comunitario RevelArte Ucayali',
    ubicacion: 'Pucallpa · Ucayali',
    departamento: 'Ucayali',
    tipo: 'Proyecto Comunitario Territorial',
    periodo: '2021 – 2024',
    lat: -8.3854,
    lng: -74.5395,
    articulacion: 'Juventudes Amazónicas · Equipos Comunitarios Ucayali',
    descripcion: 'Iniciativa sociocultural que emplea metodologías artístico-participativas para abordar salud mental, identidad y cohesión comunitaria con jóvenes de Ucayali.'
  },
  {
    id: 'obs-org-6',
    nombre: 'Centro de Investigación Social y Educación Popular ALTERNATIVA',
    ubicacion: 'San Martín de Porres · Lima',
    departamento: 'Lima',
    tipo: 'Organización Comunitaria / Red Territorial',
    periodo: 'Activo',
    lat: -12.0124,
    lng: -77.0618,
    articulacion: 'Organizaciones Barriales de Lima Norte · Redes de Educación Popular',
    descripcion: 'Institución referente en educación popular, desarrollo local participativo, fortalecimiento de liderazgos vecinales y acompañamiento psicosocial comunitario en Lima Norte.'
  },
  {
    id: 'obs-org-7',
    nombre: 'Asociación Kallpa – Promoción Integral de la Salud y Juventudes',
    ubicacion: 'Lima y Cusco',
    departamento: 'Cusco',
    tipo: 'Organización Comunitaria / Red Territorial',
    periodo: 'Activo',
    lat: -13.5320,
    lng: -71.9675,
    articulacion: 'Redes Juveniles · Comunidades Educativas y Locales',
    descripcion: 'Organización orientada al protagonismo juvenil, prevención de violencias basadas en género, derechos sexuales y reproductivos y salud mental comunitaria.'
  },
  {
    id: 'obs-org-8',
    nombre: 'Socios En Salud – Programa de Salud Mental y Protección Social',
    ubicacion: 'Carabayllo · Lima',
    departamento: 'Lima',
    tipo: 'Organización Comunitaria / Red Territorial',
    periodo: 'Activo',
    lat: -11.8892,
    lng: -77.0335,
    articulacion: 'Agentes Comunitarios de Salud · Redes Vecinales de Lima Norte',
    descripcion: 'Trabajo sostenido con agentes comunitarios de salud para el acompañamiento domiciliario, salud mental comunitaria y protección social en poblaciones vulnerables.'
  },
  {
    id: 'obs-org-9',
    nombre: 'Redes de Participación Juvenil Intercultural de Cusco',
    ubicacion: 'Provincia de Cusco · Cusco',
    departamento: 'Cusco',
    tipo: 'Organización Comunitaria / Red Territorial',
    periodo: 'Activo',
    lat: -13.5171,
    lng: -71.9785,
    articulacion: 'Organizaciones Juveniles Andinas · Espacios de Concertación Local',
    descripcion: 'Articulación de colectivos juveniles que impulsan agenda pública contra la discriminación, defensa territorial y participación ciudadana intercultural.'
  },
  {
    id: 'obs-org-10',
    nombre: 'Comités Comunitarios de Protección Escolar Intercultural de Purús',
    ubicacion: 'Puerto Esperanza · Purús, Ucayali',
    departamento: 'Ucayali',
    tipo: 'Proyecto Comunitario Territorial',
    periodo: '2022 – 2025',
    lat: -9.7714,
    lng: -70.7089,
    articulacion: 'Comunidades Indígenas · Instituciones Educativas Interculturales Bilingües',
    descripcion: 'Iniciativa territorial de protección integral de niñas, niños y adolescentes y convivencia escolar libre de violencia en comunidades fronterizas de la Amazonía.'
  }
];




