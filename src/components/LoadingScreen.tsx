import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mountain } from "lucide-react";

interface LoadingScreenProps {
  onFinish?: () => void;
  duration?: number;
}

export default function LoadingScreen({
  onFinish,
  duration = 2200,
}: LoadingScreenProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const step = 100 / (duration / 30);

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        return next >= 100 ? 100 : next;
      });
    }, 30);

    const timeout = setTimeout(() => {
      setVisible(false);
      onFinish?.();
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [duration, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] bg-green-900 flex flex-col items-center justify-center"
        >

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
            className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center"
          >
            <Mountain size={40} className="text-white" />
          </motion.div>

          <h1 className="text-white text-2xl font-bold mt-8 tracking-wide">
            Desa Wisata Turi
          </h1>

          <p className="text-green-200 text-sm mt-2 uppercase tracking-[4px]">
            Sleman, Yogyakarta
          </p>

          <div className="w-64 h-1.5 bg-white/10 rounded-full mt-10 overflow-hidden">
            <motion.div
              className="h-full bg-white rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="text-green-200 text-xs mt-3">
            {Math.floor(progress)}%
          </span>

        </motion.div>
      )}
    </AnimatePresence>
  );
}
