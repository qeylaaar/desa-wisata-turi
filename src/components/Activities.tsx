import { Clock3, Signal } from "lucide-react";
import { activities } from "../data/activities";

export default function Activities() {
  return (
    <section id="aktivitas" className="py-28 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <span className="uppercase tracking-[4px] text-widuri-700 font-semibold">
            Aktivitas
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Hal Seru yang Bisa Kamu Lakukan
          </h2>

          <p className="mt-5 text-ink-600 max-w-2xl mx-auto">
            Dari tracking, camping, hingga pentas budaya, Widuri
            menyediakan beragam aktivitas untuk semua kalangan usia.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
          {activities.map((item) => (
            <div
              key={item.id}
              className="group relative h-96 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition duration-500"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />

              {/* gradient so white text stays readable over any photo */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-black/10" />

              {/* frosted-glass icon badge */}
              <div className="absolute top-5 left-5 w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-2xl shadow-lg">
                {item.icon}
              </div>

              <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-2 text-gray-200 leading-6 text-sm">
                  {item.description}
                </p>

                <div className="flex items-center gap-3 mt-5 flex-wrap">
                  <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1.5 text-xs font-medium">
                    <Clock3 size={14} />
                    {item.duration}
                  </div>

                  <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md border border-white/20 rounded-full px-3.5 py-1.5 text-xs font-medium">
                    <Signal size={14} />
                    {item.level}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
