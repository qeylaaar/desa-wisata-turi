import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

// Smooth scroll dengan easing cubic — sama seperti yang dipakai Navbar
const smoothScrollTo = (targetY: number) => {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const duration = 750;
  let startTime: number | null = null;

  const ease = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (timestamp: number) => {
    if (!startTime) startTime = timestamp;
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * ease(progress));
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const scroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => smoothScrollTo(0)}
      className="fixed bottom-8 right-8 bg-green-600 hover:bg-green-700 active:scale-90 text-white p-4 rounded-full shadow-xl z-50 transition-transform duration-150"
    >
      <ArrowUp />
    </button>
  );
}