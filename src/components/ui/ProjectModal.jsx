import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink } from "lucide-react";

export function ProjectModal({ project, isOpen, onClose }) {
  // Prevent scrolling when modal is open
  if (typeof window !== "undefined") {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }

  return (
    <AnimatePresence>
      {isOpen && project && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 sm:p-6">
          <style>{`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
            .hide-scrollbar {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
          `}</style>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4 }}
            className="hide-scrollbar relative w-full max-w-4xl bg-[#0C0C0C] border-2 border-[rgba(255,255,255,0.1)] rounded-[30px] sm:rounded-[40px] shadow-[0_0_50px_rgba(0,0,0,0.5)] max-h-[90vh] overflow-y-auto overflow-x-hidden flex flex-col"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-50 backdrop-blur-md cursor-pointer"
            >
              <X size={24} />
            </button>

            {/* Inner Padding Container */}
            <div
              className="p-6 sm:p-10 md:p-12 flex flex-col gap-8 sm:gap-10 w-full"
              style={{
                padding: "1.5rem",
              }}
            >
              {/* Header */}
              <div className="flex flex-col gap-3 pr-12">
                <span className="text-white/50 font-bold uppercase tracking-widest text-sm sm:text-base">
                  {project.cat}
                </span>
                <h3 className="text-white font-black uppercase text-[clamp(2rem,5vw,4rem)] leading-[1.1] tracking-tight break-words">
                  {project.name}
                </h3>
              </div>

              {/* Image Preview */}
              <div className="w-full h-[250px] sm:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden bg-black/50 border border-[rgba(255,255,255,0.05)] shrink-0">
                <img
                  src={project.images.col2}
                  alt={project.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content area */}
              <div className="flex flex-col gap-10">
                {/* Description */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-white font-bold uppercase tracking-widest text-base sm:text-lg border-b border-[rgba(255,255,255,0.1)] pb-2">
                    Description
                  </h4>
                  <p className="text-[#D7E2EA] font-light leading-relaxed text-base sm:text-lg opacity-80 whitespace-pre-wrap">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="flex flex-col gap-4">
                  <h4 className="text-white font-bold uppercase tracking-widest text-base sm:text-lg border-b border-[rgba(255,255,255,0.1)] pb-2">
                    Technology Used
                  </h4>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {project.technologies?.map((tech, i) => (
                      <span
                        key={i}
                        className="px-5 py-2.5 rounded-md bg-white/5 border border-[rgba(255,255,255,0.1)] text-[#D7E2EA] text-sm sm:text-base font-medium hover:bg-white/10 transition-colors"
                        style={{ padding: "0.3rem .5rem" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="pt-8 border-t border-[rgba(255,255,255,0.1)] mt-4">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-10 py-4 sm:py-5 text-white font-bold uppercase tracking-widest rounded-2xl hover:opacity-90 transition-opacity w-full sm:w-auto justify-center group"
                  style={{
                    background:
                      "linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)",
                    boxShadow:
                      "0px 4px 4px rgba(181, 1, 167, 0.25) inset, 4px 4px 12px #7721B1 inset",
                  }}
                >
                  <span
                    className="text-base sm:text-lg"
                    style={{ padding: "0.2rem 1rem" }}
                  >
                    Visit
                  </span>
                  <ExternalLink
                    size={22}
                    className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
