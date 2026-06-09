import React, { useEffect } from 'react';

const Toast = ({ message, actionLabel, onAction, onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!duration) return undefined;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] max-w-sm w-[calc(100%-2rem)] animate-fadeIn">
      <div className="bg-[var(--text-dark)] text-white rounded-2xl shadow-xl px-5 py-4 flex items-center justify-between gap-3">
        <p className="text-sm font-body flex-1">{message}</p>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="text-sm font-semibold text-primary bg-white px-3 py-1.5 rounded-full shrink-0 hover:bg-[var(--primary-soft)] transition-colors"
          >
            {actionLabel}
          </button>
        )}
        <button type="button" onClick={onClose} className="text-white/70 hover:text-white text-lg leading-none">
          ×
        </button>
      </div>
    </div>
  );
};

export default Toast;
