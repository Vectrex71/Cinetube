import React, { useEffect } from 'react';
import { X, Heart, Coffee, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[180] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-lg border border-white/10 bg-[#151821] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h2
                id="support-modal-title"
                className="text-sm font-semibold tracking-wider text-gray-100 uppercase"
              >
                Support CineTube
              </h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded p-1 text-gray-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Schließen"
              >
                <X size={18} />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-4 p-6">
              <div className="space-y-3 rounded-md border border-white/10 bg-[#10131a] p-5">
                <div className="flex items-center gap-2.5">
                  <Heart size={18} className="shrink-0 text-rose-400" />
                  <h3 className="text-sm font-semibold text-white">
                    100 % kostenlos, werbefrei &amp; mit Herzblut entwickelt
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-gray-300">
                  CineTube hat keine Paywalls, keine Abos und keine versteckten Kosten. Alle
                  Funktionen – vom 3D-Coverflow über Genre-Filter bis zur persönlichen Merkliste –
                  stehen komplett frei zur Verfügung.
                </p>
                <p className="text-sm leading-relaxed text-gray-400">
                  Wenn dir CineTube Freude bereitet oder deinen Filmabend bereichert, hilft ein
                  vollkommen freiwilliger Kaffee dabei, die Weiterentwicklung und neue Features am
                  Laufen zu halten.
                </p>
              </div>

              <a
                href="https://buymeacoffee.com/hj_wuethrich"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-md border border-sky-500/30 bg-[#182131]/70 px-4 py-3.5 transition hover:border-sky-400/60 hover:bg-[#1d2a40]"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-white/10 bg-black/50">
                    <Coffee size={20} className="text-amber-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">Buy Me a Coffee</p>
                    <p className="truncate font-mono text-xs text-sky-400">
                      buymeacoffee.com/hj_wuethrich
                    </p>
                  </div>
                </div>
                <ExternalLink
                  size={18}
                  className="shrink-0 text-sky-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-6 py-4">
              <p className="text-xs text-gray-400">
                Danke, dass du Filme mit CineTube entdeckst.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 whitespace-nowrap rounded border border-sky-500/30 bg-[#1b2436] px-4 py-2 text-xs font-medium text-white transition hover:border-sky-400/60 hover:bg-[#233049]"
              >
                Zurück zu CineTube
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
