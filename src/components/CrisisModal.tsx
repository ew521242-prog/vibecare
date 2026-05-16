import { motion, AnimatePresence } from "motion/react";
import { Phone, Heart, X } from "lucide-react";

interface CrisisModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CrisisModal({ isOpen, onClose }: CrisisModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-sage-900/40 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl bg-amber-50 p-6 shadow-2xl ring-1 ring-amber-200"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1 text-amber-900/50 hover:bg-amber-100 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600">
                <Heart size={32} fill="currentColor" />
              </div>

              <div className="space-y-2">
                <h2 className="text-xl font-bold text-amber-900">Kamu Tidak Sendirian</h2>
                <p className="text-sm leading-relaxed text-amber-800/80">
                  Aku paham segalanya terasa sangat berat saat ini. Tapi tolong, jangan menyerah dulu. Ada orang-orang yang peduli dan siap mendengarkanmu 24/7.
                </p>
              </div>

              <div className="grid w-full gap-3">
                <a
                  href="tel:08113855472"
                  className="flex items-center justify-between rounded-2xl bg-white p-4 font-medium text-amber-900 shadow-sm ring-1 ring-amber-200 transition-all hover:bg-amber-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <Phone size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-amber-700/60 font-bold uppercase tracking-wider">LISA Helpline</p>
                      <p className="text-sm">0811-3855-472</p>
                    </div>
                  </div>
                </a>

                <a
                  href="tel:119"
                  className="flex items-center justify-between rounded-2xl bg-white p-4 font-medium text-amber-900 shadow-sm ring-1 ring-amber-200 transition-all hover:bg-amber-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                      <Phone size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-amber-700/60 font-bold uppercase tracking-wider">Layanan Sejiwa</p>
                      <p className="text-sm">119 (Ext. 8)</p>
                    </div>
                  </div>
                </a>
              </div>

              <p className="text-[10px] text-amber-700/50 uppercase tracking-widest font-semibold">
                Layanan ini gratis dan rahasia
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
