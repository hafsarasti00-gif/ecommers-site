import React from 'react';

const PageLoader = ({ show, label = 'Loading' }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white/80 backdrop-blur-md">
      <div className="flex flex-col items-center gap-6 px-8">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-2 border-[#e8e4df] rounded-full" />
          <div className="absolute inset-0 border-2 border-transparent border-t-[var(--primary)] border-r-[var(--primary-dark)] rounded-full animate-spin" />
          <div className="absolute inset-2 border border-[#f5f3f0] rounded-full flex items-center justify-center">
            <span className="text-lg font-light text-[#1a1a1a]">S</span>
          </div>
        </div>

        <div className="text-center space-y-2">
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#999] animate-pulse">
            Shopique
          </p>
          <p className="text-sm font-light text-[#1a1a1a] tracking-wide">{label}</p>
        </div>

        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--border-soft)] overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[var(--primary)] via-[var(--primary-dark)] to-[var(--primary)] animate-[shimmer_0.9s_ease-in-out_infinite]"
          style={{ width: '40%' }}
        />
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(350%); }
        }
      `}</style>
    </div>
  );
};

export default PageLoader;
