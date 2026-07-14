import { ExternalLink, MessageSquareHeart, Quote, Star } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import { testimonials, placeRatings } from "../data/testimonials";

export default function Testimonials() {
  const hasTestimonials = testimonials.length > 0;

  return (
    <section className="py-28 bg-white">

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-widuri-700 font-semibold">
            Testimoni
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Apa Kata Pengunjung?
          </h2>

          <p className="mt-5 text-ink-600 max-w-xl mx-auto">
            Ulasan asli pengunjung Widuri di Google Maps — bisa dicek
            langsung lewat tautan di setiap kartu, bukan karangan.
          </p>

        </div>

        {hasTestimonials ? (
          <>
            {/* Badge rating asli, tertaut ke listing Google Maps sungguhan */}
            <div className="flex flex-wrap justify-center gap-4 mt-10">
              {placeRatings.map((place) => (
                <a
                  key={place.name}
                  href={place.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-cream-100 hover:bg-cream-200 border border-cream-300 rounded-2xl px-6 py-4 transition group"
                >
                  <div className="flex items-center gap-1.5 text-gold-500 shrink-0">
                    <Star size={22} fill="currentColor" />
                    <span className="font-display font-bold text-2xl text-ink-900">
                      {place.rating}
                    </span>
                  </div>
                  <div className="text-sm text-left leading-tight">
                    <p className="font-semibold text-ink-800">{place.name}</p>
                    <p className="text-ink-500">{place.count} ulasan Google Maps</p>
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-ink-400 group-hover:text-widuri-700 transition shrink-0"
                  />
                </a>
              ))}
            </div>

            {/* Kutipan ulasan */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
              {testimonials.map((t) => (
                <a
                  key={t.id}
                  href={t.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col bg-cream-100 hover:bg-cream-200 rounded-3xl p-7 transition"
                >
                  <Quote className="text-widuri-300" size={30} fill="currentColor" />

                  <p className="mt-4 text-ink-700 leading-7 flex-1">
                    &ldquo;{t.quote}&rdquo;
                  </p>

                  <div className="mt-6 pt-4 border-t border-cream-300 text-xs text-ink-500 space-y-0.5">
                    <p className="font-semibold text-ink-700">
                      Google Maps &middot; {t.listing}
                    </p>
                    <p>Diterjemahkan dari ulasan asli berbahasa Inggris</p>
                  </div>
                </a>
              ))}
            </div>

            <p className="text-center text-sm text-ink-500 mt-10">
              Sudah pernah berkunjung? Tulis ulasanmu sendiri di{" "}
              <a
                href={placeRatings[0].mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-widuri-700 font-semibold hover:underline"
              >
                Google Maps
              </a>{" "}
              atau tag kami di Instagram{" "}
              <a
                href="https://www.instagram.com/wisatadusunturi/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-widuri-700 font-semibold hover:underline"
              >
                @wisatadusunturi
              </a>
              .
            </p>
          </>
        ) : (
          // Belum ada testimoni asli yang bisa ditampilkan — daripada
          // memasang ulasan karangan, ajak pengunjung sungguhan berbagi cerita.
          <div className="mt-16 bg-cream-100 rounded-3xl shadow-sm p-12 text-center flex flex-col items-center">

            <div className="w-16 h-16 rounded-2xl bg-widuri-100 flex items-center justify-center">
              <MessageSquareHeart className="text-widuri-700" size={30} />
            </div>

            <h3 className="text-2xl font-bold mt-6">
              Jadilah yang Pertama Berbagi Cerita
            </h3>

            <p className="text-ink-600 mt-3 max-w-md">
              Belum ada ulasan yang ditampilkan di sini. Habis berkunjung ke
              Widuri? Tag kami di Instagram, ceritamu bisa jadi yang pertama
              tampil di halaman ini.
            </p>

            <a
              href="https://www.instagram.com/wisatadusunturi/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-widuri-600 hover:bg-widuri-700 text-white px-6 py-3 rounded-xl font-semibold transition mt-7"
            >
              <InstagramIcon size={18} />
              Tag @wisatadusunturi
            </a>

          </div>
        )}

      </div>

    </section>
  );
}
