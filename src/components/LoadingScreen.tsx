import { useEffect, useState } from "react";
import widuriLogo from "../assets/logo/widuri-logo.png";

interface LoadingScreenProps {
  onFinish?: () => void;
}

export default function LoadingScreen({ onFinish }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 5;
      });
    }, 180);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => {
        setHide(true);
        onFinish?.();
      }, 400);

      return () => clearTimeout(timeout);
    }
  }, [progress, onFinish]);

  if (hide) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-widuri-950 to-widuri-800 transition-opacity duration-500 ${
        progress >= 100 ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute w-40 h-40 rounded-full border-4 border-widuri-600/40 animate-ping" />
        <div className="bg-white rounded-3xl px-6 py-5 shadow-2xl">
          <img src={widuriLogo} alt="Widuri" className="h-16 w-auto animate-bounce" />
        </div>
      </div>

      <p className="mt-8 text-widuri-200 uppercase tracking-[4px] text-sm">
        Sleman, Yogyakarta
      </p>

      <div className="mt-10 w-64 h-2 bg-widuri-800/60 rounded-full overflow-hidden">
        <div
          className="h-full bg-gold-300 rounded-full transition-all duration-200"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      <p className="mt-4 text-widuri-200 text-sm">
        {Math.min(progress, 100)}%
      </p>
    </div>
  );
}
