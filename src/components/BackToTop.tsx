import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {

  const [show, setShow] = useState(false);

  useEffect(() => {

    const scroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener("scroll", scroll);

    return () => window.removeEventListener("scroll", scroll);

  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Kembali ke atas"
      className="fixed bottom-8 right-8 bg-widuri-600 hover:bg-widuri-700 text-white p-4 rounded-full shadow-xl z-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
    >
      <ArrowUp />
    </button>
  );
}