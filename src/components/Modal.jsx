import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";

export default function Modal({ open, onClose, children, title }) {
  return <AnimatePresence>
    {open && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <motion.div className="modal-panel" role="dialog" aria-modal="true" aria-label={title || "Details"} initial={{ y: 24, scale: .97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 16, scale: .98, opacity: 0 }} transition={{ type: "spring", damping: 25, stiffness: 260 }}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X size={19}/></button>
        {children}
      </motion.div>
    </motion.div>}
  </AnimatePresence>;
}
