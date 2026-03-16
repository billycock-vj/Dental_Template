import { clinicData } from "@/lib/clinic";

export default function Gallery() {
  return (
    <section id="galeria" className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Galería
          </p>
          <h2 className="mb-4 text-3xl font-bold text-slate-900 md:text-4xl">
            Conoce nuestras instalaciones
          </h2>
          <p className="text-lg text-slate-600">
            Un espacio moderno y acogedor para tu atención dental en {clinicData.district}.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {clinicData.images.gallery.map((img) => (
            <div
              key={img.alt}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
            >
              <img
                src={img.src}
                alt={`${img.alt} - ${clinicData.name}`}
                className="aspect-[4/3] w-full object-cover transition group-hover:scale-105"
                width={400}
                height={300}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
