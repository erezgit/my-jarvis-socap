"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  side?: "left" | "right";
  title?: string;
  children: React.ReactNode;
}

export function MobileDrawer({
  open,
  onClose,
  side = "left",
  title,
  children,
}: MobileDrawerProps) {
  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (open) {
      document.addEventListener("keydown", handleEscape);
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open, onClose]);

  const translateClass = side === "left"
    ? open ? "translate-x-0" : "-translate-x-full"
    : open ? "translate-x-0" : "translate-x-full";

  const positionClass = side === "left" ? "left-0" : "right-0";

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 ${positionClass} h-full w-72 bg-[#1a1a1a] border-r border-[#333] z-50 transform transition-transform duration-300 ease-out md:hidden ${translateClass}`}
        role="dialog"
        aria-modal="true"
        aria-label={title || "Navigation drawer"}
      >
        {/* Header with close button */}
        {title && (
          <div className="flex items-center justify-between p-4 border-b border-[#333]">
            <span className="text-[#e0e0e0] font-medium">{title}</span>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-[#6e7681] hover:bg-[#252525] hover:text-white transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="h-full overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  );
}
