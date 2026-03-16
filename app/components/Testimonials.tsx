import { clinicData } from "@/lib/clinic";

export default function Testimonials() {
  return (
    <section id="testimonios" className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Opiniones
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">
            Lo que dicen nuestros pacientes
          </h2>
          <p className="text-lg text-slate-600">
            Más de {clinicData.reviewsCount} pacientes nos recomiendan. Tu opinión también cuenta.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {clinicData.testimonials.map((item) => (
            <article
              key={item.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover"
                  width={48}
                  height={48}
                />
                <div className="flex gap-1 text-amber-400">
                {Array.from({ length: item.rating }).map((_, i) => (
                    <svg key={i} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
              <p className="mb-6 text-slate-600">&ldquo;{item.text}&rdquo;</p>
              <p className="font-semibold text-slate-900">{item.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
