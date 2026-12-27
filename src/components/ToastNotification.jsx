import React from "react";
import { Check } from "lucide-react";

export default function ToastNotification({ message }) {
  if (!message) return null;

  return (
    <div className="awwwards-toast-pill" role="status" aria-live="polite">
      <div className="toast-content">
        <Check size={15} className="toast-check-icon" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </div>
  );
}
