import { useEffect } from 'react';
import { Download, FileText, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#171916]/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white text-[#171916] max-w-4xl w-full h-[88vh] flex flex-col border border-[#171916]/20"
          >
            {/* Modal Toolbar */}
            <div className="bg-[#F2F0E9] border-b border-[#171916]/15 px-5 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-[#171916]" aria-hidden="true" />
                <span id="resume-modal-title" className="font-display font-semibold text-sm sm:text-base">
                  Resume · {PROFILE.name}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#171916] text-[#F2F0E9] text-xs sm:text-sm font-semibold hover:bg-[#2a2d28] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#B8D66A]" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="p-2 border border-[#171916]/20 hover:bg-[#171916] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded Actual Resume PDF */}
            <div className="flex-1 bg-[#E5E2D9] relative">
              <object
                data={`${PROFILE.resumeUrl}#view=FitH`}
                type="application/pdf"
                className="w-full h-full"
                aria-label="Sanjivanee Todakar Resume PDF"
              >
                <div className="h-full flex flex-col items-center justify-center p-8 text-center">
                  <p className="text-sm text-[#3A3C36] mb-4">
                    Inline PDF preview is not available in this browser view.
                  </p>
                  <a
                    href={PROFILE.resumeUrl}
                    download={PROFILE.resumeFileName}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#171916] text-[#F2F0E9] text-sm font-semibold"
                  >
                    <Download className="w-4 h-4 text-[#B8D66A]" aria-hidden="true" />
                    <span>Download {PROFILE.resumeFileName}</span>
                  </a>
                </div>
              </object>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
