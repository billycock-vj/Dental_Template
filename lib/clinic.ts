export const clinicData = {
  name: "Light Consultorios Dentales",
  legalName: "Light Consultorios Dentales",
  phone: "987174125",
  phoneDisplay: "987 174 125",
  whatsapp: "51987174125",
  email: "contacto@lightdental.pe",
  address: "Av. Túpac Amaru 4810, Comas 15316, Lima, Perú",
  district: "Comas",
  city: "Lima",
  country: "Perú",
  rating: 4.9,
  reviewsCount: 172,
  slogan: "Tu sonrisa en las mejores manos",
  description:
    "Clínica dental en Comas, Lima. Especialistas en odontología general, ortodoncia, odontología pediátrica y tratamientos dentales. Atención profesional, reservas por WhatsApp y citas rápidas.",
  url: "https://www.lightdental.pe",
  mapQuery: "Comas, Lima, Peru",
  images: {
    hero: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80",
        alt: "Consultorio dental moderno",
      },
      {
        src: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&q=80",
        alt: "Sala de espera acogedora",
      },
      {
        src: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&q=80",
        alt: "Área de tratamiento dental",
      },
    ],
  },
  services: [
    {
      id: "odontologia-general",
      title: "Odontología General",
      description:
        "Evaluación, diagnóstico y tratamiento integral para mantener una salud bucal óptima.",
      icon: "🦷",
    },
    {
      id: "ortodoncia",
      title: "Ortodoncia y Brackets",
      description:
        "Tratamientos para alinear tu sonrisa con opciones modernas y seguimiento profesional.",
      icon: "✨",
    },
    {
      id: "pediatrica",
      title: "Odontología Pediátrica",
      description:
        "Atención especializada para niños en un entorno amable y seguro.",
      icon: "👶",
    },
    {
      id: "limpieza",
      title: "Limpieza Dental",
      description:
        "Profilaxis y prevención para cuidar encías y dientes de forma periódica.",
      icon: "🧹",
    },
    {
      id: "blanqueamiento",
      title: "Blanqueamiento Dental",
      description:
        "Mejora estética de tu sonrisa con procedimientos seguros y efectivos.",
      icon: "💎",
    },
    {
      id: "urgencias",
      title: "Urgencias Dentales",
      description:
        "Atención rápida para dolor dental, fracturas o molestias inesperadas.",
      icon: "🚑",
    },
  ],
  benefits: [
    {
      title: "Atención profesional",
      description: "Equipo especializado y trato cercano",
    },
    {
      title: "Ubicación accesible",
      description: "En Comas, fácil de llegar",
    },
    {
      title: "Para toda la familia",
      description: "Niños, jóvenes y adultos",
    },
    {
      title: "Reserva por WhatsApp",
      description: "Respuesta rápida y citas flexibles",
    },
  ],
  testimonials: [
    {
      name: "María G.",
      text: "Excelente atención, me explicaron todo el tratamiento y me sentí muy cómoda. La clínica está muy limpia y el personal es muy amable.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&q=80",
    },
    {
      name: "Carlos R.",
      text: "Llevé a mi hijo y el trato fue excelente. Lo hicieron sentir tranquilo. Totalmente recomendado para familias.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80",
    },
    {
      name: "Ana L.",
      text: "Agendé por WhatsApp en minutos y me atendieron puntualmente. Muy profesionales y precios justos.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80",
    },
  ],
  faqs: [
    {
      q: "¿Cómo puedo reservar una cita dental?",
      a: "Puedes reservar por WhatsApp (987 174 125), llamada telefónica o dejando tus datos en el formulario web. Te responderemos rápidamente para confirmar tu cita.",
    },
    {
      q: "¿Atienden a niños?",
      a: "Sí, contamos con odontología pediátrica especializada. Nuestros profesionales tienen experiencia en hacer que los más pequeños se sientan cómodos durante la consulta.",
    },
    {
      q: "¿Ofrecen tratamientos de brackets?",
      a: "Sí, realizamos evaluaciones y tratamientos completos de ortodoncia y brackets. Agenda una consulta para conocer las opciones disponibles.",
    },
    {
      q: "¿Dónde está ubicada la clínica?",
      a: "Estamos en Comas, Lima. La dirección exacta es Av. Túpac Amaru 4810. Fácil acceso para pacientes de Comas y distritos cercanos.",
    },
    {
      q: "¿Cuál es el horario de atención?",
      a: "Atendemos de lunes a sábado. Contáctanos por WhatsApp para conocer los horarios disponibles y agendar tu cita.",
    },
  ],
} as const;

export type ClinicData = typeof clinicData;
