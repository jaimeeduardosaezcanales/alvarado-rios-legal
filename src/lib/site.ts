export const SITE = {
  name: "Alvarado & Ríos",
  slug: "alvarado-rios",
  vertical: "b2b",
  tagline: "Asesoría jurídica corporativa, tributaria y laboral para empresas en crecimiento.",
  description: "Demo B2B de Studio Onyx: estudio jurídico y tributario con diagnóstico interactivo de cumplimiento y solicitud de asesoría.",
  url: "https://alvarado-rios.cl",
  lang: "es",
  locale: "es_CL",
  email: "contacto@alvaradorios-demo.cl",
  phone: "56912345678",
  phoneDisplay: "+56 9 1234 5678",
  city: "Santiago · Valdivia",
  whatsappHref(message = "Hola, me gustaría recibir más información.") {
    const clean = this.phone.replace(/\D/g, "");
    return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
  },
} as const;
