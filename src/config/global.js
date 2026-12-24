export default {
  global: {
    Name: 'Planeación y mejora de la producción agropecuaria',
    Description:
      'Desarrolla los conceptos para planear la producción agropecuaria, como la empresa y los sistemas productivos, la planeación de recursos, los inventarios, el presupuesto, la seguridad y salud en el trabajo, los aspectos ambientales, el talento humano, la productividad, el mercadeo, el programa de producción, las herramientas de análisis y la mejora continua.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'La empresa y los sistemas de producción agropecuarios',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'La empresa agropecuaria',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Sistemas de producción agropecuarios',
            hash: 't_1_2',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Planeación de recursos e inventarios',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Planeación de recursos',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Inventarios en sistemas productivos automatizados',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Presupuesto de producción, seguridad y aspectos ambientales',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Presupuesto de producción',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Seguridad y salud en el trabajo, y aspectos ambientales',
            hash: 't_3_2',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Talento humano e índice de productividad',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Talento humano',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Índice de productividad',
            hash: 't_4_2',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Estrategias de mercadeo y programa de producción',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Estrategias de mercadeo',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Programa de producción y herramientas de análisis',
            hash: 't_5_2',
          },
        ],
      },
      {
        nombreRuta: 'tema6',
        numero: '6',
        titulo: 'Mejora y ajuste del programa de producción',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '6.1',
            titulo:
              'Oportunidades de mejora: concepto, tipos y características',
            hash: 't_6_1',
          },
          {
            numero: '6.2',
            titulo: 'Análisis crítico, revisión e identificación de problemas',
            hash: 't_6_2',
          },
          {
            numero: '6.3',
            titulo: 'Priorización y análisis de causa raíz',
            hash: 't_6_3',
          },
          {
            numero: '6.4',
            titulo: 'Diseño y tipos de acciones de mejora',
            hash: 't_6_4',
          },
          {
            numero: '6.5',
            titulo:
              'Ajuste del programa: flexibilidad, capacidad y reprogramación',
            hash: 't_6_5',
          },
          {
            numero: '6.6',
            titulo: 'Análisis de costos, riesgos y contingencias',
            hash: 't_6_6',
          },
          {
            numero: '6.7',
            titulo:
              'Seguimiento, evaluación de impacto y aprendizaje organizacional',
            hash: 't_6_7',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Aspecto ambiental',
      significado:
        'elemento de una actividad productiva que interactúa con el ambiente, como el consumo de agua o la generación de residuos.',
    },
    {
      termino: 'Causa raíz',
      significado:
        'origen fundamental de un problema; al eliminarla, se evita que el problema se repita.',
    },
    {
      termino: 'Eficacia',
      significado:
        'grado en que se alcanzan las metas o los resultados programados.',
    },
    {
      termino: 'Eficiencia',
      significado:
        'grado en que se optimizan los recursos empleados para obtener un resultado.',
    },
    {
      termino: 'Elemento de protección personal',
      significado:
        'dispositivo que utiliza el trabajador para protegerse de un riesgo que no ha podido eliminarse por otros medios.',
    },
    {
      termino: 'Indicador',
      significado:
        'expresión cuantitativa que mide el comportamiento de una variable y permite compararla con una meta establecida.',
    },
    {
      termino: 'Inventario',
      significado:
        'conjunto de bienes que una organización mantiene para su uso futuro en producción, mantenimiento o venta.',
    },
    {
      termino: 'Matriz de compatibilidad',
      significado:
        'tabla que indica qué sustancias químicas pueden almacenarse juntas y cuáles deben mantenerse separadas.',
    },
    {
      termino: 'Mezcla de mercadeo',
      significado:
        'combinación de producto, precio, plaza y promoción utilizada para atender las necesidades de un mercado.',
    },
    {
      termino: 'PEPS',
      significado:
        'criterio de rotación de inventarios según el cual los primeros productos en entrar son los primeros en salir.',
    },
    {
      termino: 'PHVA',
      significado:
        'ciclo de mejora continua compuesto por cuatro etapas: planear, hacer, verificar y actuar.',
    },
    {
      termino: 'Presupuesto',
      significado:
        'expresión monetaria de los planes de una organización para un periodo determinado.',
    },
    {
      termino: 'Productividad',
      significado:
        'relación entre la producción obtenida y los recursos utilizados para lograrla.',
    },
    {
      termino: 'Programa de producción',
      significado:
        'plan detallado que establece actividades, cantidades, fechas, responsables y recursos necesarios para cumplir las metas productivas.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad de seguir y verificar el recorrido de un insumo o producto a lo largo de la cadena productiva.',
    },
  ],
  referencias: [
    {
      referencia:
        'Chiavenato, I. (2011). Administración de recursos humanos. El capital humano de las organizaciones (9.ª ed.). McGraw-Hill.',
      link: '',
    },
    {
      referencia:
        'Congreso de Colombia. (1993). Ley 99 de 1993, por la cual se crea el Ministerio del Medio Ambiente y se organiza el Sistema Nacional Ambiental.',
      link: '',
    },
    {
      referencia:
        'Congreso de Colombia. (2025). Ley 2466 de 2025, por medio de la cual se modifica parcialmente la normatividad laboral.',
      link: '',
    },
    {
      referencia:
        'Heizer, J. y Render, B. (2014). Principios de administración de operaciones (9.ª ed.). Pearson Educación.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2020). Resolución 082394 de 2020, requisitos para la certificación en Buenas Prácticas Agrícolas.',
      link: '',
    },
    {
      referencia:
        'Kotler, P. y Armstrong, G. (2013). Fundamentos de marketing (11.ª ed.). Pearson Educación.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Comercio, Industria y Turismo. (2019). Decreto 957 de 2019, criterios de clasificación del tamaño empresarial.',
      link: '',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2015). Decreto 1072 de 2015, Decreto Único Reglamentario del Sector Trabajo.',
      link: '',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2018). Decreto 1496 de 2018, por el cual se adopta el Sistema Globalmente Armonizado de Clasificación y Etiquetado de Productos Químicos.',
      link: '',
    },
    {
      referencia:
        'Presidencia de la República. (1950). Código Sustantivo del Trabajo (Decreto 2663 de 1950).',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06 - Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Paola Andrea Tello Zambrano',
          cargo: 'Experta temática',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paula Marcela Vidal Quintero',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Juan José Calderón Gutiérrez',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristian Fernando Martinez Sánchez',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
