const translations = {
  ca: {
    nav: {
      about: "L'Esdeveniment",
      speakers: "Ponents",
      vibecoding: "Vibecoding Lounge",
      agenda: "Programa",
      venue: "Ubicació",
      faq: "Preguntes",
      myTicket: "El meu passi",
      registerBtn: "Aconsegueix Entrada"
    },
    hero: {
      tag: "EDICIÓ 2026 • DIVENDRES, 18 DE DESEMBRE • CENTRE BIT MENORCA",
      title: "La gran trobada tecnològica de Google Developers a Menorca",
      subtitle: "Celebrem la cloenda de l'any amb 4 experts de referència en Cloud, Web, Mobile i Product, el laboratori pràctic Vibecoding Lounge amb Google AI Studio, i una sessió de networking amb càtering.",
      ctaPrimary: "Reserva la teva plaça de franc",
      ctaSecondary: "Explora el Programa",
      dateLabel: "Divendres, 18 de Desembre",
      timeLabel: "Capvespre (16:30h - 23:00h)",
      venueLabel: "Centre Bit Menorca, Alaior",
      stats: {
        speakers: "4 Ponents TOP",
        speakersDesc: "Experts en Cloud, Web, Mobile i Product",
        vibecoding: "Vibecoding Lounge",
        vibecodingDesc: "Experimenta amb Google AI Studio",
        networking: "Càtering & Networking",
        networkingDesc: "Cloenda de l'any de la comunitat tech"
      }
    },
    countdown: {
      title: "Comença el compte enrere pel DevFest Menorca",
      subtitle: "Divendres, 18 de Desembre 2026 • 16:30 CET",
      days: "Dies",
      hours: "Hores",
      minutes: "Minuts",
      seconds: "Segons",
      addToCalendar: "Afegir al Google Calendar"
    },
    speakersSection: {
      title: "Ponents de primer nivell",
      subtitle: "4 experts de referència en Cloud, Web, Mobile i Product.",
      roles: {
        laura: "Google Developer Expert en Cloud",
        lauraDesc: "Com els grans videojocs fan servir Google Cloud per escalar a milions de jugadors, decidir en temps real i sobreviure a llançaments massius.",
        joan: "Google Developer Expert en Web Technologies • FedEx",
        joanDesc: "Més enllà de Lighthouse: traces reals amb DevTools i Perfetto per entendre LCP, INP i CLS, i les APIs modernes que porten el rendiment al següent nivell.",
        victor: "Google Developer Expert Web & Mobile • CTO Capgemini",
        victorDesc: "Com portar els teus jocs Flutter al 3D sense canviar de motor: grafs d'escena, bucles de renderitzat i rendiment a la GPU amb Impeller.",
        maria: "Tech Product Manager a Iberia (Capitole)",
        mariaDesc: "Product Management aplicat a una comunitat fan: funnel, mètriques, backlog i growth darrere del Pink Pony Club España."
      }
    },
    vibecodingSection: {
      badge: "ESPAI DESTACAT & HANDS-ON",
      title: "Vibecoding Lounge",
      subtitle: "L'espai d'experimentació, col·laboració i prototipatge amb Google AI Studio.",
      spaceLocation: "Ubicació: Plaça Bit (1r pis del Centre Bit)",
      description: "Un format casual i distès envoltat de sofàs, cadires menorquines i puffs a la Plaça Bit, dissenyat per connectar idees amb el codi en temps real. Els participants utilitzaran Google AI Studio per crear prototips funcionals de solucions web i mòbils guiats per experts.",
      feature1Title: "Grups reduïts",
      feature1Desc: "Sessions dinàmiques amb atenció propera i format participatiu.",
      feature2Title: "Experimenta amb Google AI Studio",
      feature2Desc: "Descobreix la velocitat de prototipar aplicacions i fluxos d'IA sense fricció.",
      feature3Title: "Recomanam portar el teu portàtil",
      feature3Desc: "Porta el teu equip per treballar directament sobre les teves pròpies idees.",
      feature4Title: "Resolució de dubtes al moment",
      feature4Desc: "Mentors i experts acompanyant-te durant tot el procés de creació.",
      cta: "Sol·licita plaça al Vibecoding Lounge",
      limitedSpots: "Places limitades (prèvia inscripció)",
      sessionHint: "En sol·licitar l'entrada se't demanarà en quina sessió del Vibecoding Lounge vols participar."
    },
    agendaSection: {
      title: "Programa de la jornada",
      subtitle: "Quatre xerrades a l'Auditori i, en paral·lel, dues sessions pràctiques al Vibecoding Lounge.",
      talksTitle: "Xerrades i programa general",
      vibeTitle: "Vibecoding Lounge · Plaça Bit",
      vibeNote: "En paral·lel a les xerrades · Places limitades amb inscripció prèvia",
      requestTurn: "Sol·licitar torn",
      moreInfo: "Més info",
      sessionHint: "En sol·licitar l'entrada se't demanarà en quina sessió del Vibecoding Lounge vols participar.",
      talks: [
        {
          time: "16:30 - 16:45",
          duration: "15 min",
          category: "social",
          title: "Acollida, acreditacions i benvinguda",
          desc: "Arribada al Centre Bit Menorca, lliurament d'acreditacions i primers contactes.",
          room: "Hall Principal"
        },
        {
          time: "16:45 - 17:00",
          duration: "15 min",
          category: "keynote",
          title: "Obertura oficial del DevFest Menorca",
          desc: "Benvinguda a càrrec dels organitzadors: GDG Menorca i Centre Bit Menorca.",
          room: "Auditori"
        },
        {
          time: "17:00 - 17:40",
          duration: "40 min",
          category: "keynote",
          title: "Insert Coin, Play Google Cloud",
          speaker: "Laura Morillo",
          longDesc: "T'has preguntat mai què hi ha darrere d'una partida en línia, de l'anunci que et surt mentre jugues al mòbil o de quan el carrer s'omple de gent caçant criatures virtuals? Darrere de cada victòria i de cada partida hi ha una infraestructura gegant treballant a l'ombra perquè tot funcioni sense petar.\n\nEn aquesta xerrada descobrirem com alguns dels títols més icònics del món dels videojocs utilitzen les eines del núvol de Google per resoldre els seus reptes més grans: des de com clonar sales de combat a l'instant quan es connecten milions de persones alhora, fins a com prendre decisions intel·ligents en temps real o sobreviure al llançament més massiu de la història.\n\nVine a desgranar la tecnologia que sosté les teves partides preferides!",
          desc: "Com els grans videojocs fan servir Google Cloud per escalar a milions de jugadors, decidir en temps real i sobreviure a llançaments massius.",
          room: "Auditori"
        },
        {
          time: "17:40 - 18:20",
          duration: "40 min",
          category: "keynote",
          title: "Optimització de rendiment web extrem, Core Web Vitals i l'evolució dels estàndards moderns de frontend",
          speaker: "Joan León",
          longDesc: "Quan les eines habituals ja no expliquen per què una pàgina va lenta, cal baixar un nivell. En aquesta xerrada anirem més enllà de la puntuació de Lighthouse. Gravarem traces reals amb el panell Performance de Chrome DevTools i les obrirem a Perfetto per veure què passa al main thread, a la xarxa i al renderitzat, i com tot això acaba afectant LCP, INP i CLS.\n\nA la segona part veurem cap a on evoluciona la plataforma: APIs i patrons moderns que resolen problemes de rendiment que abans necessitaven llibreries o workarounds. També veurem com Modern Web Guidance porta aquestes bones pràctiques, juntament amb les dades de compatibilitat de Baseline, directament als agents de codi.\n\nT'enduràs un mètode per investigar el rendiment a fons i criteris per adoptar estàndards moderns amb seguretat.",
          desc: "Més enllà de Lighthouse: traces reals amb DevTools i Perfetto per entendre LCP, INP i CLS, i les APIs modernes que porten el rendiment al següent nivell.",
          room: "Auditori"
        },
        {
          time: "18:20 - 18:35",
          duration: "15 min",
          category: "social",
          title: "Pausa cafè & Espai Networking",
          desc: "Pausa per recarregar energies i intercanviar impressions entre ponències i tallers.",
          room: "Zona Lounge"
        },
        {
          time: "18:35 - 19:15",
          duration: "40 min",
          category: "keynote",
          title: "Trencant les dues dimensions: gràfics i interacció 3D en jocs Flutter",
          speaker: "Víctor Carreras",
          longDesc: "El desenvolupament de videojocs amb Flutter ha demostrat la seva efectivitat en entorns 2D, però les mecàniques modernes exigeixen cada vegada més profunditat espacial, càmeres dinàmiques i elements tridimensionals. En aquesta xerrada explorarem com traspassar el pla bidimensional sense necessitat d'abandonar l'ecosistema per migrar a motors pesants. Analitzarem patrons d'arquitectura per integrar grafs d'escena 3D, la sincronització dels bucles de renderitzat, la mescla de capes interactives i com treure el màxim rendiment de la GPU amb Impeller per construir experiències híbrides i immersives.",
          desc: "Com portar els teus jocs Flutter al 3D sense canviar de motor: grafs d'escena, bucles de renderitzat i rendiment a la GPU amb Impeller.",
          room: "Auditori"
        },
        {
          time: "19:15 - 19:55",
          duration: "40 min",
          category: "keynote",
          title: "Com crear i fer créixer un club de fans com a producte d'èxit",
          speaker: "María Sánchez",
          longDesc: "Si creus que gestionar un club de fans de Chappell Roan consisteix només a pujar edits a TikTok i cridar als concerts, prepara't per a un plot twist. Com a Senior Product Manager, acostumada a prendre decisions basades en dades, vinc a explicar-vos com he aplicat estratègia de Producte (físic i digital) a la creació i l'escalat del Pink Pony Club España.\n\nVeurem com tractar una comunitat fan com si fos un producte digital: des de plantejar el disseny del funnel d'adquisició fins a crear les nostres pròpies mètriques d'èxit. Parlarem de partnerships estratègics, de com prioritzar el backlog de la comunitat basant-nos en el ROI emocional, i de l'estratègia de growth i retenció d'usuaris a través del nostre merchandising de brilli-brilli. A més, tindrem una part pràctica per convertir-te en PM del Pink Pony Club España per un dia.\n\nEn aquesta xerrada, els meus dos mons col·lideixen per demostrar que el Product Management serveix per a tot. Prepareu-vos per a una bona sessió de mètriques i fangirleig!",
          desc: "Product Management aplicat a una comunitat fan: funnel, mètriques, backlog i growth darrere del Pink Pony Club España.",
          room: "Auditori"
        },
        {
          time: "19:55 - 20:10",
          duration: "15 min",
          category: "keynote",
          title: "Conclusions, taula de preguntes i agraïments",
          desc: "Tancament de les sessions plenàries i balanç de la jornada amb els ponents.",
          room: "Auditori"
        },
        {
          time: "20:15 - 23:00",
          duration: "165 min",
          category: "social",
          title: "Cloenda: Càtering & Networking",
          desc: "Acabam la jornada en un ambient relaxat: càtering, begudes i temps per conversar amb ponents i assistents.",
          room: "Plaça Bit & Terrassa"
        }
      ],
      vibeSessions: [
        {
          time: "17:15 - 18:15",
          duration: "60 min",
          category: "vibe",
          title: "Vibecoding Lounge - Sessió 1",
          speaker: "Grups reduïts amb suport de mentors",
          desc: "Laboratori pràctic intensiu amb Google AI Studio: de la idea al prototip web i mòbil.",
          room: "Plaça Bit (1r pis)"
        },
        {
          time: "18:35 - 19:35",
          duration: "60 min",
          category: "vibe",
          title: "Vibecoding Lounge - Sessió 2",
          speaker: "Grups reduïts amb suport de mentors",
          desc: "Segona sessió pràctica d'experimentació i prototipatge assistit amb Google AI Studio.",
          room: "Plaça Bit (1r pis)"
        }
      ]
    },
    venueSection: {
      tag: "COM ARRIBAR",
      title: "Centre Bit Menorca",
      subtitle: "El parc d'innovació tecnològica a Alaior.",
      address: "Av. des Camp Verd, 4, 07730 Alaior, Illes Balears",
      directions: "A 10 minuts de Maó i amb ràpid accés des de Ciutadella per la carretera general (Me-1).",
      parking: "Aparcament gratuït i ampli a la mateixa entrada.",
      openMap: "Obrir a Google Maps",
      buildingCaption: "Edifici CentreBit Menorca a Alaior"
    },
    faqSection: {
      title: "Preguntes freqüents",
      items: [
        {
          q: "L'esdeveniment és realment gratuït?",
          a: "Sí, l'entrada al DevFest Menorca és 100% de franc gràcies a l'organització de GDG Menorca i Centre Bit Menorca amb el suport de Google Developers. Inclou accés a les ponències, activitats i al càtering de cloenda."
        },
        {
          q: "Com em puc inscriure al Vibecoding Lounge?",
          a: "En emplenar el formulari de registre, selecciona la casella d'interès pel Vibecoding Lounge. Les places són en grups reduïts per garantir una atenció propera."
        },
        {
          q: "Cal que porti el meu propi ordinador portàtil?",
          a: "Recomanam portar el teu propi portàtil si tens intenció de participar activament al Vibecoding Lounge, per poder desenvolupar les teves idees en el teu entorn habitual."
        },
        {
          q: "Puc assistir només a una part de l'esdeveniment?",
          a: "Tot i que recomanam viure l'experiència completa des de les 16:30h, pots incorporar-te segons la teva disponibilitat horària."
        },
        {
          q: "Es podrà seguir per streaming si no puc venir presencialment?",
          a: "Sí! Les ponències de l'auditori seran retransmeses en directe per streaming perquè ningú es quedi sense accés al contingut."
        }
      ]
    },
    partnersSection: {
      tag: "ORGANITZA",
      title: "Organitza",
      subtitle: "Una iniciativa conjunta de GDG Menorca i Centre Bit Menorca per impulsar l'ecosistema tecnològic de l'illa."
    },
    sponsorsSection: {
      title: "AMB EL SUPORT DE"
    },
    closedModal: {
      title: "Les inscripcions encara estan tancades!",
      text: "Molt aviat estaran obertes al públic. Pots unir-te a la nostra comunitat per rebre un avís:",
      cta: "Uneix-te a GDG Menorca"
    },
    modal: {
      title: "Reserva la teva entrada gratuïta",
      subtitle: "Uneix-te al DevFest Menorca • Divendres, 18 de desembre al Centre Bit",
      nameLabel: "Nom complet",
      emailLabel: "Correu electrònic",
      roleLabel: "Perfil professional / Ocupació",
      rolePlaceholder: "Ex: Frontend Developer, Enginyer, Estudiant, Product Manager...",
      vibeCheckbox: "M'agradaria participar al Vibecoding Lounge (Grups reduïts a la Plaça Bit)",
      dietLabel: "Preferència alimentària pel càtering (opcional)",
      dietPlaceholder: "Vegetarià, celíac, sense al·lèrgies...",
      submitBtn: "Confirmar la meva inscripció",
      cancelBtn: "Tancar",
      successTitle: "¡Inscripció confirmada!",
      successDesc: "T'hem assignat el teu passi oficial per al DevFest Menorca. T'esperem el divendres 18 de desembre al Centre Bit!",
      ticketPass: "PASSI D'ACCÉS OFICIAL",
      ticketNumber: "TICKET #DFM-2026-",
      printBtn: "Descarregar / Imprimir Entrada",
      closeBtn: "Fet",
      alreadyRegistered: "Ja t'has registrat? Fes clic aquí per veure el teu passi."
    },
    footer: {
      rights: "DevFest Menorca és una iniciativa de GDG Menorca i Centre Bit Menorca amb el suport de Google Developers.",
      credits: "Divendres, 18 de desembre de 2026 • Alaior, Menorca."
    }
  },

  es: {
    nav: {
      about: "El Evento",
      speakers: "Ponentes",
      vibecoding: "Vibecoding Lounge",
      agenda: "Programa",
      venue: "Ubicación",
      faq: "Preguntas",
      myTicket: "Mi entrada",
      registerBtn: "Conseguir Entrada"
    },
    hero: {
      tag: "EDICIÓN 2026 • VIERNES, 18 DE DICIEMBRE • CENTRE BIT MENORCA",
      title: "El gran encuentro tecnológico de Google Developers en Menorca",
      subtitle: "Celebramos el cierre de año con 4 expertos de referencia en Cloud, Web, Mobile y Product, el laboratorio práctico Vibecoding Lounge con Google AI Studio, y una sesión de networking con cátering.",
      ctaPrimary: "Reserva tu plaza gratis",
      ctaSecondary: "Explora el Programa",
      dateLabel: "Viernes, 18 de Diciembre",
      timeLabel: "Tarde (16:30h - 23:00h)",
      venueLabel: "Centre Bit Menorca, Alaior",
      stats: {
        speakers: "4 Ponentes TOP",
        speakersDesc: "Expertos en Cloud, Web, Mobile y Product",
        vibecoding: "Vibecoding Lounge",
        vibecodingDesc: "Experimenta con Google AI Studio",
        networking: "Cátering & Networking",
        networkingDesc: "Cierre de año de la comunidad tech"
      }
    },
    countdown: {
      title: "Comienza la cuenta atrás para el DevFest Menorca",
      subtitle: "Viernes, 18 de Diciembre 2026 • 16:30 CET",
      days: "Días",
      hours: "Horas",
      minutes: "Minutos",
      seconds: "Segundos",
      addToCalendar: "Añadir a Google Calendar"
    },
    speakersSection: {
      title: "Ponentes de primer nivel",
      subtitle: "4 expertos de referencia en Cloud, Web, Mobile y Product.",
      roles: {
        laura: "Google Developer Expert en Cloud",
        lauraDesc: "Cómo los grandes videojuegos usan Google Cloud para escalar a millones de jugadores, decidir en tiempo real y sobrevivir a lanzamientos masivos.",
        joan: "Google Developer Expert en Web Technologies • FedEx",
        joanDesc: "Más allá de Lighthouse: trazas reales con DevTools y Perfetto para entender LCP, INP y CLS, y las APIs modernas que llevan el rendimiento al siguiente nivel.",
        victor: "Google Developer Expert Web & Mobile • CTO Capgemini",
        victorDesc: "Cómo llevar tus juegos Flutter al 3D sin cambiar de motor: grafos de escena, bucles de renderizado y rendimiento en GPU con Impeller.",
        maria: "Tech Product Manager en Iberia (Capitole)",
        mariaDesc: "Product Management aplicado a una comunidad fan: funnel, métricas, backlog y growth detrás del Pink Pony Club España."
      }
    },
    vibecodingSection: {
      badge: "ESPACIO DESTACADO & HANDS-ON",
      title: "Vibecoding Lounge",
      subtitle: "El espacio de experimentación, colaboración y prototipado con Google AI Studio.",
      spaceLocation: "Ubicación: Plaça Bit (1ª planta del Centre Bit)",
      description: "Un formato casual y distendido rodeado de sofás, sillas menorquinas y puffs en la Plaça Bit, diseñado para conectar ideas con código en tiempo real. Los participantes utilizarán Google AI Studio para crear prototipos funcionales de soluciones web y móviles guiados por expertos.",
      feature1Title: "Grupos reducidos",
      feature1Desc: "Sesiones dinámicas con atención cercana y formato participativo.",
      feature2Title: "Experimenta con Google AI Studio",
      feature2Desc: "Descubre la velocidad de prototipar aplicaciones y flujos de IA sin fricción.",
      feature3Title: "Recomendamos traer tu portátil",
      feature3Desc: "Trae tu equipo para trabajar directamente sobre tus propias ideas.",
      feature4Title: "Resolución de dudas al momento",
      feature4Desc: "Mentores y expertos acompañándote durante todo el proceso de creación.",
      cta: "Solicitar plaza en el Vibecoding Lounge",
      limitedSpots: "Plazas limitadas (previa inscripción)",
      sessionHint: "Al solicitar la entrada se te preguntará en qué sesión del Vibecoding Lounge quieres participar."
    },
    agendaSection: {
      title: "Programa de la jornada",
      subtitle: "Cuatro charlas en el Auditorio y, en paralelo, dos sesiones prácticas en el Vibecoding Lounge.",
      talksTitle: "Charlas y programa general",
      vibeTitle: "Vibecoding Lounge · Plaça Bit",
      vibeNote: "En paralelo a las charlas · Plazas limitadas con inscripción previa",
      requestTurn: "Solicitar turno",
      moreInfo: "Más info",
      sessionHint: "Al solicitar la entrada se te preguntará en qué sesión del Vibecoding Lounge quieres participar.",
      talks: [
        {
          time: "16:30 - 16:45",
          duration: "15 min",
          category: "social",
          title: "Acreditaciones y bienvenida",
          desc: "Llegada al Centre Bit Menorca, entrega de acreditaciones y primeros contactos.",
          room: "Hall Principal"
        },
        {
          time: "16:45 - 17:00",
          duration: "15 min",
          category: "keynote",
          title: "Apertura oficial del DevFest Menorca",
          desc: "Bienvenida por parte de los organizadores: GDG Menorca y Centre Bit Menorca.",
          room: "Auditorio"
        },
        {
          time: "17:00 - 17:40",
          duration: "40 min",
          category: "keynote",
          title: "Insert Coin, Play Google Cloud",
          speaker: "Laura Morillo",
          longDesc: "¿Te has preguntado alguna vez qué hay detrás de una partida online, el anuncio que te aparece mientras juegas en tu móvil o cuando se llena la calle de gente cazando criaturas virtuales? Detrás de cada victoria y de partida, hay una infraestructura gigante trabajando en la sombra para que todo funcione sin explotar.\n\nEn esta charla descubriremos cómo algunos de los títulos más icónicos del mundo del videojuego utilizan las herramientas de la nube de Google para resolver sus mayores desafíos: desde cómo clonar salas de combate al instante cuando se conectan millones de personas a la vez, hasta cómo tomar decisiones inteligentes en tiempo real o sobrevivir al lanzamiento más masivo de la historia.\n\n¡Ven a desgranar la tecnología que sostiene tus partidas favoritas!",
          desc: "Cómo los grandes videojuegos usan Google Cloud para escalar a millones de jugadores, decidir en tiempo real y sobrevivir a lanzamientos masivos.",
          room: "Auditorio"
        },
        {
          time: "17:40 - 18:20",
          duration: "40 min",
          category: "keynote",
          title: "Optimización de rendimiento web extremo, Core Web Vitals y la evolución de los estándares modernos de frontend",
          speaker: "Joan León",
          longDesc: "Cuando las herramientas habituales ya no explican por qué una página va lenta, hay que bajar un nivel. En esta charla iremos más allá de la puntuación de Lighthouse. Grabaremos trazas reales con el panel Performance de Chrome DevTools y las abriremos en Perfetto para ver qué pasa en el main thread, en la red y en el renderizado, y cómo todo eso acaba afectando a LCP, INP y CLS.\n\nEn la segunda parte veremos hacia dónde evoluciona la plataforma: APIs y patrones modernos que resuelven problemas de rendimiento que antes necesitaban librerías o workarounds. También veremos cómo Modern Web Guidance lleva estas buenas prácticas, junto con los datos de compatibilidad de Baseline, directamente a los agentes de código.\n\nTe llevarás un método para investigar el rendimiento a fondo y criterios para adoptar estándares modernos con seguridad.",
          desc: "Más allá de Lighthouse: trazas reales con DevTools y Perfetto para entender LCP, INP y CLS, y las APIs modernas que llevan el rendimiento al siguiente nivel.",
          room: "Auditorio"
        },
        {
          time: "18:20 - 18:35",
          duration: "15 min",
          category: "social",
          title: "Pausa café & Espacio Networking",
          desc: "Pausa para recargar energías e intercambiar impresiones entre ponencias.",
          room: "Zona Lounge"
        },
        {
          time: "18:35 - 19:15",
          duration: "40 min",
          category: "keynote",
          title: "Rompiendo las dos dimensiones: Gráficos e interacción 3D en juegos Flutter",
          speaker: "Víctor Carreras",
          longDesc: "El desarrollo de videojuegos en Flutter ha demostrado su efectividad en entornos 2D, pero las mecánicas modernas exigen cada vez más profundidad espacial, cámaras dinámicas y elementos tridimensionales. En esta charla exploraremos cómo traspasar el plano bidimensional sin necesidad de abandonar el ecosistema para migrar a motores pesados. Analizaremos patrones de arquitectura para integrar grafos de escena 3D, la sincronización de bucles de renderizado, la mezcla de capas interactivas y cómo exprimir el rendimiento de la GPU con Impeller para construir experiencias híbridas y envolventes.",
          desc: "Cómo llevar tus juegos Flutter al 3D sin cambiar de motor: grafos de escena, bucles de renderizado y rendimiento en GPU con Impeller.",
          room: "Auditorio"
        },
        {
          time: "19:15 - 19:55",
          duration: "40 min",
          category: "keynote",
          title: "Cómo crear y crecer un club de fans como producto de éxito",
          speaker: "María Sánchez",
          longDesc: "Si crees que gestionar un club de fans de Chappell Roan consiste solo en subir edits a TikTok y gritar en conciertos prepárate para un plot twist. Como Senior Product Manager, acostumbrada a tomar decisiones basadas en datos vengo a contaros cómo he aplicado estrategia de Producto (físico y digital) a la creación y escalado del Pink Pony Club España.\n\nVeremos cómo tratar una comunidad fan como si fuera un producto digital: desde plantear el diseño del funnel de adquisición hasta crear nuestras propias métricas de éxito. Hablaremos de partnerships estratégicos, de cómo priorizar el backlog de la comunidad basándonos en el ROI emocional, y de la estrategia de growth y retención de usuarios a través de nuestro merchandising de brilli-brilli. Además, tendremos una parte práctica para convertirte en PM de Pink Pony Club España por un día.\n\nEn esta charla, mis dos mundos colisionan para demostrar que el Product Management sirve para todo ¡Preparaos para una buena sesión de métricas y fangirleo!",
          desc: "Product Management aplicado a una comunidad fan: funnel, métricas, backlog y growth detrás del Pink Pony Club España.",
          room: "Auditorio"
        },
        {
          time: "19:55 - 20:10",
          duration: "15 min",
          category: "keynote",
          title: "Conclusiones, mesa de preguntas y agradecimientos",
          desc: "Cierre de sesiones plenarias y balance de la jornada con los ponentes.",
          room: "Auditorio"
        },
        {
          time: "20:15 - 23:00",
          duration: "165 min",
          category: "social",
          title: "Cierre: Cátering & Networking",
          desc: "Terminamos la jornada en un ambiente relajado: cátering, bebidas y tiempo para conversar con ponentes y asistentes.",
          room: "Plaça Bit & Terraza"
        }
      ],
      vibeSessions: [
        {
          time: "17:15 - 18:15",
          duration: "60 min",
          category: "vibe",
          title: "Vibecoding Lounge - Sesión 1",
          speaker: "Grupos reducidos con mentores",
          desc: "Laboratorio práctico intensivo con Google AI Studio: de la idea al prototipo web y móvil.",
          room: "Plaça Bit (1ª planta)"
        },
        {
          time: "18:35 - 19:35",
          duration: "60 min",
          category: "vibe",
          title: "Vibecoding Lounge - Sesión 2",
          speaker: "Grupos reducidos con mentores",
          desc: "Segunda sesión práctica de experimentación y prototipado asistido con Google AI Studio.",
          room: "Plaça Bit (1ª planta)"
        }
      ]
    },
    venueSection: {
      tag: "CÓMO LLEGAR",
      title: "Centre Bit Menorca",
      subtitle: "El parque balear de innovación tecnológica en Alaior.",
      address: "Av. des Camp Verd, 4, 07730 Alaior, Illes Balears",
      directions: "A 10 minutos de Mahón y con rápido acceso desde Ciutadella por la carretera Me-1.",
      parking: "Aparcamiento gratuito y accesible en la misma entrada.",
      openMap: "Abrir en Google Maps",
      buildingCaption: "Edificio CentreBit Menorca en Alaior"
    },
    faqSection: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿El evento es realmente gratuito?",
          a: "Sí, la entrada al DevFest Menorca es 100% gratuita gracias a la organización de GDG Menorca y Centre Bit Menorca con el respaldo de Google Developers. Incluye acceso a ponencias, actividades y cátering."
        },
        {
          q: "¿Cómo inscribirme al Vibecoding Lounge?",
          a: "Al rellenar el formulario de registro selecciona la casilla de interés en el Vibecoding Lounge. Los grupos son reducidos para asegurar una atención cercana."
        },
        {
          q: "¿Es necesario llevar mi portátil?",
          a: "Recomendamos traer tu propio portátil si tienes intención de participar en el Vibecoding Lounge, para desarrollar directamente tus ideas en tu entorno de trabajo."
        },
        {
          q: "¿Puedo asistir solo a una parte del evento?",
          a: "Puedes sumarte al horario que mejor se adapte a tu jornada, aunque recomendamos disfrutar la experiencia completa."
        },
        {
          q: "¿Habrá retransmisión online por streaming?",
          a: "¡Sí! Las ponencias del auditorio se retransmitirán en directo por streaming para quienes no puedan asistir presencialmente."
        }
      ]
    },
    partnersSection: {
      tag: "ORGANIZA",
      title: "Organiza",
      subtitle: "Una iniciativa conjunta de GDG Menorca y Centre Bit Menorca para impulsar el talento y la tecnología en la isla."
    },
    sponsorsSection: {
      tag: "CON EL APOYO DE",
      title: "Colaboradores"
    },
    closedModal: {
      title: "¡Las inscripciones todavía están cerradas!",
      text: "Muy pronto estarán abiertas al público. Puedes unirte a nuestra comunidad para recibir un aviso:",
      cta: "Únete a GDG Menorca"
    },
    modal: {
      title: "Reserva tu entrada gratuita",
      subtitle: "Únete al DevFest Menorca • Viernes, 18 de diciembre en Centre Bit",
      nameLabel: "Nombre completo",
      emailLabel: "Correo electrónico",
      roleLabel: "Perfil profesional / Ocupación",
      rolePlaceholder: "Ej: Frontend Developer, Ingeniero, Estudiante, Product Manager...",
      vibeCheckbox: "Quiero solicitar plaza en el Vibecoding Lounge (Grupos reducidos en Plaça Bit)",
      dietLabel: "Preferencia alimentaria para el cátering (opcional)",
      dietPlaceholder: "Vegetariano, celíaco, intolerancias...",
      submitBtn: "Confirmar mi inscripción",
      cancelBtn: "Cerrar",
      successTitle: "¡Inscripción confirmada!",
      successDesc: "Te hemos asignado tu pase oficial para el DevFest Menorca. ¡Te esperamos el viernes 18 de diciembre en Centre Bit!",
      ticketPass: "PASE DE ACCESO OFICIAL",
      ticketNumber: "TICKET #DFM-2026-",
      printBtn: "Descargar / Imprimir Entrada",
      closeBtn: "Listo",
      alreadyRegistered: "¿Ya te has registrado? Haz clic aquí para ver tu pase."
    },
    footer: {
      rights: "DevFest Menorca es una iniciativa de GDG Menorca y Centre Bit Menorca con el respaldo de Google Developers.",
      credits: "Viernes, 18 de diciembre de 2026 • Alaior, Menorca."
    }
  },

  en: {
    nav: {
      about: "About",
      speakers: "Speakers",
      vibecoding: "Vibecoding Lounge",
      agenda: "Schedule",
      venue: "Venue",
      faq: "FAQ",
      myTicket: "My Pass",
      registerBtn: "Get Ticket"
    },
    hero: {
      tag: "2026 EDITION • FRIDAY, DECEMBER 18 • CENTRE BIT MENORCA",
      title: "The premier Google Developers gathering in Menorca",
      subtitle: "Join our end-of-year celebration featuring 4 experts in Cloud, Web, Mobile and Product, the hands-on Vibecoding Lounge with Google AI Studio, and community networking with catering.",
      ctaPrimary: "Register for free",
      ctaSecondary: "View Schedule",
      dateLabel: "Friday, December 18",
      timeLabel: "Evening (4:30 PM - 11:00 PM)",
      venueLabel: "Centre Bit Menorca, Alaior",
      stats: {
        speakers: "4 Top Speakers",
        speakersDesc: "Experts in Cloud, Web, Mobile & Product",
        vibecoding: "Vibecoding Lounge",
        vibecodingDesc: "Experiment with Google AI Studio",
        networking: "Catering & Networking",
        networkingDesc: "Year-end tech community celebration"
      }
    },
    countdown: {
      title: "Countdown to DevFest Menorca",
      subtitle: "Friday, December 18, 2026 • 16:30 CET",
      days: "Days",
      hours: "Hours",
      minutes: "Mins",
      seconds: "Secs",
      addToCalendar: "Add to Google Calendar"
    },
    speakersSection: {
      title: "World-Class Speakers",
      subtitle: "4 leading experts in Cloud, Web, Mobile and Product.",
      roles: {
        laura: "Google Developer Expert in Cloud",
        lauraDesc: "How the biggest games use Google Cloud to scale to millions of players, make real-time decisions and survive massive launches.",
        joan: "Google Developer Expert in Web Technologies • FedEx",
        joanDesc: "Beyond Lighthouse: real traces with DevTools and Perfetto to understand LCP, INP and CLS, plus the modern APIs taking performance to the next level.",
        victor: "Google Developer Expert in Web & Mobile • CTO Capgemini",
        victorDesc: "Taking your Flutter games into 3D without switching engines: scene graphs, render loops and GPU performance with Impeller.",
        maria: "Tech Product Manager at Iberia (Capitole)",
        mariaDesc: "Product management applied to a fan community: the funnel, metrics, backlog and growth behind Pink Pony Club España."
      }
    },
    vibecodingSection: {
      badge: "FEATURED HANDS-ON LAB",
      title: "Vibecoding Lounge",
      subtitle: "Experimentation, collaboration, and rapid prototyping with Google AI Studio.",
      spaceLocation: "Location: Plaça Bit (1st Floor, Centre Bit)",
      description: "A relaxed lounge setting with sofas, traditional Menorcan chairs, and beanbags at Plaça Bit. Attendees will harness Google AI Studio to turn ideas into functional web and mobile prototypes alongside community mentors.",
      feature1Title: "Small group sessions",
      feature1Desc: "Interactive sessions with direct mentor support and collaborative environment.",
      feature2Title: "Experiment with Google AI Studio",
      feature2Desc: "Discover effortless AI-assisted development and multimodal velocity.",
      feature3Title: "Bringing your laptop is recommended",
      feature3Desc: "Bring your laptop to build your prototypes on your own setup.",
      feature4Title: "Instant mentor support",
      feature4Desc: "Live assistance and architectural guidance throughout the session.",
      cta: "Apply for Vibecoding Lounge",
      limitedSpots: "Limited spots (registration required)",
      sessionHint: "When requesting your ticket, you'll be asked which Vibecoding Lounge session you'd like to join."
    },
    agendaSection: {
      title: "Event Schedule",
      subtitle: "Four talks in the Auditorium and, in parallel, two hands-on sessions at the Vibecoding Lounge.",
      talksTitle: "Talks & main programme",
      vibeTitle: "Vibecoding Lounge · Plaça Bit",
      vibeNote: "Running alongside the talks · Limited spots, registration required",
      requestTurn: "Request a slot",
      moreInfo: "More info",
      sessionHint: "When requesting your ticket, you'll be asked which Vibecoding Lounge session you'd like to join.",
      talks: [
        {
          time: "16:30 - 16:45",
          duration: "15 min",
          category: "social",
          title: "Check-in & Welcome",
          desc: "Arrive at Centre Bit Menorca, pick up attendee badge, and initial networking.",
          room: "Main Hall"
        },
        {
          time: "16:45 - 17:00",
          duration: "15 min",
          category: "keynote",
          title: "Official DevFest Menorca Opening",
          desc: "Official welcome by organizers: GDG Menorca and Centre Bit Menorca.",
          room: "Auditorium"
        },
        {
          time: "17:00 - 17:40",
          duration: "40 min",
          category: "keynote",
          title: "Insert Coin, Play Google Cloud",
          speaker: "Laura Morillo",
          longDesc: "Have you ever wondered what's behind an online match, the ad that pops up while you're playing on your phone, or the moment the streets fill with people hunting virtual creatures? Behind every victory and every match there's a massive infrastructure working in the shadows to keep everything running without blowing up.\n\nIn this talk we'll discover how some of the most iconic titles in gaming use Google Cloud tools to solve their biggest challenges: from spinning up battle rooms instantly when millions of people connect at once, to making smart decisions in real time or surviving the most massive launch in history.\n\nCome and unpack the technology that powers your favourite games!",
          desc: "How the biggest games use Google Cloud to scale to millions of players, make real-time decisions and survive massive launches.",
          room: "Auditorium"
        },
        {
          time: "17:40 - 18:20",
          duration: "40 min",
          category: "keynote",
          title: "Extreme web performance optimization, Core Web Vitals and the evolution of modern frontend standards",
          speaker: "Joan León",
          longDesc: "When the usual tools can no longer explain why a page is slow, you need to go one level deeper. In this talk we'll go beyond the Lighthouse score. We'll record real traces with the Performance panel in Chrome DevTools and open them in Perfetto to see what happens on the main thread, the network and rendering, and how all of it ends up affecting LCP, INP and CLS.\n\nIn the second part we'll look at where the platform is heading: modern APIs and patterns that solve performance problems that used to require libraries or workarounds. We'll also see how Modern Web Guidance brings these best practices, together with Baseline compatibility data, straight into coding agents.\n\nYou'll walk away with a method for investigating performance in depth and criteria for adopting modern standards safely.",
          desc: "Beyond Lighthouse: real traces with DevTools and Perfetto to understand LCP, INP and CLS, plus the modern APIs taking performance to the next level.",
          room: "Auditorium"
        },
        {
          time: "18:20 - 18:35",
          duration: "15 min",
          category: "social",
          title: "Coffee Break & Networking Space",
          desc: "Take a break, grab a refreshment, and chat with fellow developers.",
          room: "Lounge Area"
        },
        {
          time: "18:35 - 19:15",
          duration: "40 min",
          category: "keynote",
          title: "Breaking the Second Dimension: 3D Graphics and Interaction in Flutter Games",
          speaker: "Víctor Carreras",
          longDesc: "Game development with Flutter has proven effective in 2D, but modern mechanics increasingly demand spatial depth, dynamic cameras and three-dimensional elements. In this talk we'll explore how to break through the 2D plane without leaving the ecosystem for heavyweight engines. We'll look at architecture patterns for integrating 3D scene graphs, synchronizing render loops, blending interactive layers and squeezing the most out of the GPU with Impeller to build immersive hybrid experiences.",
          desc: "Taking your Flutter games into 3D without switching engines: scene graphs, render loops and GPU performance with Impeller.",
          room: "Auditorium"
        },
        {
          time: "19:15 - 19:55",
          duration: "40 min",
          category: "keynote",
          title: "How to Build and Grow a Fan Club as a Successful Product",
          speaker: "María Sánchez",
          longDesc: "If you think running a Chappell Roan fan club is just about posting edits on TikTok and screaming at concerts, get ready for a plot twist. As a Senior Product Manager used to making data-driven decisions, I'll show you how I applied Product strategy (physical and digital) to creating and scaling Pink Pony Club España.\n\nWe'll look at how to treat a fan community as if it were a digital product: from designing the acquisition funnel to defining our own success metrics. We'll talk about strategic partnerships, how to prioritize the community backlog based on emotional ROI, and the growth and user-retention strategy behind our sparkly merch. Plus, there's a hands-on part where you get to be PM of Pink Pony Club España for a day.\n\nIn this talk my two worlds collide to prove that Product Management works for everything. Get ready for a good dose of metrics and fangirling!",
          desc: "Product management applied to a fan community: the funnel, metrics, backlog and growth behind Pink Pony Club España.",
          room: "Auditorium"
        },
        {
          time: "19:55 - 20:10",
          duration: "15 min",
          category: "keynote",
          title: "Q&A Panel & Closing Thoughts",
          desc: "Audience Q&A with speakers and closing remarks.",
          room: "Auditorium"
        },
        {
          time: "20:15 - 23:00",
          duration: "165 min",
          category: "social",
          title: "Closing: Catering & Networking",
          desc: "We wrap up the day in a relaxed setting: catering, drinks, and time to chat with speakers and attendees.",
          room: "Plaça Bit & Terrace"
        }
      ],
      vibeSessions: [
        {
          time: "17:15 - 18:15",
          duration: "60 min",
          category: "vibe",
          title: "Vibecoding Lounge - Session 1",
          speaker: "Small groups with mentors",
          desc: "Hands-on rapid prototyping lab with Google AI Studio: web & mobile AI experiments.",
          room: "Plaça Bit (1st Floor)"
        },
        {
          time: "18:35 - 19:35",
          duration: "60 min",
          category: "vibe",
          title: "Vibecoding Lounge - Session 2",
          speaker: "Small groups with mentors",
          desc: "Second interactive prototyping lab using Google AI Studio.",
          room: "Plaça Bit (1st Floor)"
        }
      ]
    },
    venueSection: {
      tag: "HOW TO GET THERE",
      title: "Centre Bit Menorca",
      subtitle: "The Balearic technology and innovation park in Alaior, right at the heart of Menorca.",
      address: "Av. des Camp Verd, 4, 07730 Alaior, Illes Balears",
      directions: "10 minutes from Mahón with direct Me-1 highway access from Ciutadella.",
      parking: "Free on-site parking directly outside the main entrance.",
      openMap: "Open in Google Maps",
      buildingCaption: "CentreBit Menorca Building in Alaior"
    },
    faqSection: {
      title: "Frequently Asked Questions",
      items: [
        {
          q: "Is DevFest Menorca really free?",
          a: "Yes! DevFest Menorca is 100% free of charge thanks to GDG Menorca and Centre Bit Menorca with Google Developers support. Your ticket covers all sessions, activities, and the end-of-year catering."
        },
        {
          q: "How do I register for the Vibecoding Lounge?",
          a: "Simply check the Vibecoding Lounge box when you register. Sessions run in small groups to provide dedicated mentor guidance."
        },
        {
          q: "Do I need to bring my own laptop?",
          a: "Bringing your own laptop is recommended if you join the Vibecoding Lounge, so you can build and test your prototypes on your personal setup."
        },
        {
          q: "Can I join only for specific sessions or catering?",
          a: "While we recommend experiencing the full afternoon, you are welcome to attend whatever fits your schedule."
        },
        {
          q: "Will there be a livestream?",
          a: "Yes! The auditorium sessions will be streamed live online so no one misses out."
        }
      ]
    },
    partnersSection: {
      title: "ORGANIZES",
      subtitle: "A joint initiative by GDG Menorca and Centre Bit Menorca to empower the local tech community."
    },
    sponsorsSection: {
      title: "WITH THE SUPPORT OF"
    },
    closedModal: {
      title: "Registration isn't open yet!",
      text: "It will open to the public very soon. Join our community to get notified:",
      cta: "Join GDG Menorca"
    },
    modal: {
      title: "Reserve your free ticket",
      subtitle: "Join DevFest Menorca • Friday, December 18 at Centre Bit",
      nameLabel: "Full Name",
      emailLabel: "Email Address",
      roleLabel: "Job Title / Role",
      rolePlaceholder: "e.g. Frontend Engineer, Student, PM...",
      vibeCheckbox: "I would like to join the Vibecoding Lounge (Small groups at Plaça Bit)",
      dietLabel: "Dietary restrictions for catering (optional)",
      dietPlaceholder: "Vegetarian, gluten-free, allergies...",
      submitBtn: "Confirm Registration",
      cancelBtn: "Close",
      successTitle: "Registration Confirmed!",
      successDesc: "Your DevFest Menorca pass has been generated. See you on Friday, December 18 at Centre Bit!",
      ticketPass: "OFFICIAL EVENT PASS",
      ticketNumber: "TICKET #DFM-2026-",
      printBtn: "Download / Print Pass",
      closeBtn: "Done",
      alreadyRegistered: "Already registered? Click here to view your pass."
    },
    footer: {
      rights: "DevFest Menorca is organized by GDG Menorca and Centre Bit Menorca with Google Developers support.",
      credits: "Friday, December 18, 2026 • Alaior, Menorca."
    }
  }
};
