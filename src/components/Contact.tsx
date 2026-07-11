import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

export default function Contact() {
  return (
    <section id="kontak" className="py-28 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Hubungi Kami
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Rencanakan Kunjunganmu
          </h2>

          <div className="h-0.75 w-24 rounded-full mt-4 mx-auto" style={{ background: "#58AF49" }} />

          <p className="text-gray-500 mt-5 max-w-2xl mx-auto">
            Tim pengelola Desa Wisata siap membantu informasi
            mengenai paket wisata, reservasi, maupun kegiatan desa.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-16 mt-20">

          {/* Informasi */}

          <div className="space-y-8">

            <div className="flex gap-5">

              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center">

                <MapPin className="text-green-600"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Alamat
                </h3>

                <p className="text-gray-500 mt-2">
                  Bumi Perkemahan Widuri, Donokerto,
                  Kec. Turi, Kabupaten Sleman,
                  Daerah Istimewa Yogyakarta 55551
                </p>

              </div>

            </div>

            <div className="flex gap-5">

              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center">

                <Phone className="text-green-600"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Telepon
                </h3>

                <p className="text-gray-500 mt-2">
                  +62 812 3456 7890
                </p>

              </div>

            </div>

            <div className="flex gap-5">

              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center">

                <Mail className="text-green-600"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Email
                </h3>

                <p className="text-gray-500 mt-2">
                  desawisata@email.com
                </p>

              </div>

            </div>

            <div className="flex gap-5">

              <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center">

                <Clock className="text-green-600"/>

              </div>

              <div>

                <h3 className="font-bold text-xl">
                  Jam Operasional
                </h3>

                <p className="text-gray-500 mt-2">
                  Senin - Minggu
                  <br />
                  08.00 - 17.00 WIB
                </p>

              </div>

            </div>

          </div>

          {/* Form */}

          <form className="bg-gray-50 rounded-3xl p-8 shadow">

            <div className="space-y-6">

              <input
                type="text"
                placeholder="Nama Lengkap"
                className="w-full p-4 rounded-xl border outline-none focus:border-green-600"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full p-4 rounded-xl border outline-none focus:border-green-600"
              />

              <input
                type="text"
                placeholder="Subjek"
                className="w-full p-4 rounded-xl border outline-none focus:border-green-600"
              />

              <textarea
                rows={6}
                placeholder="Tulis pesan..."
                className="w-full p-4 rounded-xl border outline-none focus:border-green-600"
              />

              <button className="w-full bg-green-600 hover:bg-green-700 transition text-white rounded-xl py-4 flex items-center justify-center gap-3 font-semibold">

                <Send size={18}/>

                Kirim Pesan

              </button>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}