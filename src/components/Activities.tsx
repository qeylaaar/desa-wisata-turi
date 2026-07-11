import { Clock3, Gauge } from "lucide-react";
import { activities } from "../data/activities";

export default function Activities() {
  return (
    <section className="py-28 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Aktivitas
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Hal Seru yang Bisa Dilakukan
          </h2>

          <div className="h-0.75 w-24 rounded-full mt-4 mx-auto" style={{ background: "#58AF49" }} />

          <p className="mt-5 text-gray-500 max-w-2xl mx-auto">
            Berbagai aktivitas menarik telah disiapkan untuk
            melengkapi pengalaman wisata Anda bersama
            keluarga maupun rombongan.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {activities.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mt-6">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-500 leading-7">
                {item.description}
              </p>

              <div className="flex items-center gap-5 mt-6 pt-6 border-t border-gray-100 text-gray-500">

                <div className="flex items-center gap-2">
                  <Clock3 size={18} className="text-green-600" />
                  {item.duration}
                </div>

                <div className="flex items-center gap-2">
                  <Gauge size={18} className="text-green-600" />
                  {item.level}
                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}
