import {

  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white">

      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid lg:grid-cols-4 gap-10">

          <div>

            <h2 className="text-3xl font-bold">
              Desa Wisata
            </h2>

            <p className="mt-5 text-green-100 leading-7">
              Menyajikan pengalaman wisata berbasis alam,
              budaya, edukasi, dan pemberdayaan masyarakat.
            </p>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-5">
              Menu
            </h3>

            <ul className="space-y-3 text-green-100">

              <li>Beranda</li>
              <li>Destinasi</li>
              <li>Paket Wisata</li>
              <li>Galeri</li>

            </ul>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-5">
              Informasi
            </h3>

            <ul className="space-y-3 text-green-100">

              <li>Tentang Desa</li>
              <li>Kontak</li>
              <li>FAQ</li>
              <li>Kebijakan Privasi</li>

            </ul>

          </div>

          <div>

            <h3 className="font-bold text-xl mb-5">
              Ikuti Kami
            </h3>

            <div className="flex gap-4">


            </div>

            <div className="flex gap-3 mt-8">

              <MapPin />

              Turi, Sleman, DI Yogyakarta

            </div>

          </div>

        </div>

        <hr className="border-green-700 my-10"/>

        <div className="flex flex-col md:flex-row justify-between items-center text-green-200">

          <p>
            © 2026 Desa Wisata. All Rights Reserved.
          </p>

          <p>
            Built with ❤️ using React & Tailwind CSS
          </p>

        </div>

      </div>

    </footer>
  );
}