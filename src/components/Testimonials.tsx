import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { testimonials } from "../data/testimonials";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setCurrent((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const item = testimonials[current];

  return (
    <section className="py-28 bg-white">

      <div className="max-w-5xl mx-auto px-6">

        <div className="text-center">

          <span className="uppercase tracking-[4px] text-green-600 font-semibold">
            Testimoni
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Apa Kata Pengunjung?
          </h2>

          <div className="h-0.75 w-24 rounded-full mt-4 mx-auto" style={{ background: "#58AF49" }} />

          <p className="mt-5 text-gray-500">
            Pengalaman mereka menjadi motivasi kami
            untuk terus menghadirkan pelayanan terbaik.
          </p>

        </div>

        <div className="relative mt-20 bg-gray-50 rounded-3xl shadow-lg p-10">

          <div className="flex flex-col items-center">

            <img
              src={item.image}
              alt={item.name}
              className="w-28 h-28 rounded-full object-cover border-4 border-green-500"
            />

            <div className="flex mt-6">

              {Array.from({ length: item.rating }).map((_, index) => (
                <Star
                  key={index}
                  size={22}
                  fill="currentColor"
                  className="text-yellow-400"
                />
              ))}

            </div>

            <p className="text-center text-gray-600 text-lg leading-8 mt-8 max-w-3xl italic">

              "{item.comment}"

            </p>

            <h3 className="mt-8 text-2xl font-bold">
              {item.name}
            </h3>

            <span className="text-gray-500">
              {item.city}
            </span>

          </div>

          <button
            onClick={prevSlide}
            className="absolute left-5 top-1/2 -translate-y-1/2 bg-white rounded-full shadow-lg p-3 hover:bg-green-600 hover:text-white transition"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-5 top-1/2 -translate-y-1/2 bg-white rounded-full shadow-lg p-3 hover:bg-green-600 hover:text-white transition"
          >
            <ChevronRight />
          </button>

        </div>

        <div className="flex justify-center gap-3 mt-10">

          {testimonials.map((_, index) => (

            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-3 rounded-full transition-all ${
                current === index
                  ? "bg-green-600 w-10"
                  : "bg-gray-300 w-3"
              }`}
            />

          ))}

        </div>

      </div>

    </section>
  );
}