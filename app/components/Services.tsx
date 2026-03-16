import { clinicData } from "@/lib/clinic";

export default function Services() {
  return (
    <section id="servicios" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Servicios dentales
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">
            Tratamientos para toda la familia
          </h2>
          <p className="text-lg text-slate-600">
            Atención integral con enfoque profesional, seguimiento cercano y
            tratamientos adaptados a cada paciente.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clinicData.services.map((service) => (
            <article
              key={service.id}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-lg"
            >
              <div className="mb-4 text-3xl">{service.icon}</div>
              <h3 className="mb-3 text-xl font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mb-6 text-slate-600">{service.description}</p>
              <a
                href="#reserva"
                className="inline-flex items-center gap-2 font-semibold text-blue-600 transition hover:text-blue-700"
              >
                Solicitar evaluación
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
