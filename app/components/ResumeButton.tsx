"use client";

import { useState } from "react";
import ResumeModal from "./ResumeModal";

/** Opens the flame-bordered résumé modal. */
export default function ResumeButton({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        Résumé
      </button>
      <ResumeModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
