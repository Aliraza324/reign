import React from 'react';

const Loader = ({ fullScreen = true, size = 'md' }) => {
  const sizes = {
    sm: { wrapper: 'w-16 h-16', ring: 'w-12 h-12', inner: 'w-8 h-8', dot: 'w-2 h-2' },
    md: { wrapper: 'w-24 h-24', ring: 'w-20 h-20', inner: 'w-12 h-12', dot: 'w-3 h-3' },
    lg: { wrapper: 'w-32 h-32', ring: 'w-28 h-28', inner: 'w-16 h-16', dot: 'w-4 h-4' },
  };

  const currentSize = sizes[size] || sizes.md;

  const LoaderContent = () => (
    <div className={`relative ${currentSize.wrapper} flex items-center justify-center`}>
      {/* Outer rotating ring */}
      <div
        className={`absolute ${currentSize.ring} rounded-full border-4 border-transparent border-t-[#C5A44E] border-r-[#C5A44E]/30 animate-spin`}
        style={{ animationDuration: '1.2s' }}
      />

      {/* Middle pulsing ring */}
      <div
        className={`absolute ${currentSize.inner} rounded-full bg-gradient-to-br from-[#C5A44E]/20 to-[#BF9B4F]/10 animate-pulse`}
      />

      {/* Inner rotating ring (opposite direction) */}
      <div
        className={`absolute ${currentSize.inner} rounded-full border-2 border-transparent border-b-[#BF9B4F] border-l-[#BF9B4F]/50 animate-spin`}
        style={{ animationDirection: 'reverse', animationDuration: '0.8s' }}
      />

      {/* Center crown/logo element */}
      <div className="relative flex items-center justify-center">
        <svg
          className="w-6 h-6 text-[#C5A44E] animate-pulse"
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{ animationDuration: '1.5s' }}
        >
          <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
        </svg>
      </div>

      {/* Orbiting dots */}
      <div className="absolute w-full h-full animate-spin" style={{ animationDuration: '2s' }}>
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 ${currentSize.dot} rounded-full bg-[#C5A44E]`} />
      </div>
      <div className="absolute w-full h-full animate-spin" style={{ animationDuration: '2s', animationDelay: '0.5s' }}>
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 ${currentSize.dot} rounded-full bg-[#BF9B4F]/70`} />
      </div>
      <div className="absolute w-full h-full animate-spin" style={{ animationDuration: '2s', animationDelay: '1s' }}>
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 ${currentSize.dot} rounded-full bg-[#C5A44E]/50`} />
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-[#FDF8F3] to-[#FFF8E7]">
        <LoaderContent />

        {/* Brand text with shimmer effect */}
        <div className="mt-8 overflow-hidden">
          <h2 className="text-2xl font-bold tracking-widest text-[#C5A44E] animate-pulse">
            REIGN
          </h2>
        </div>

        {/* Loading text */}
        <p className="mt-2 text-sm text-[#8B7635] tracking-wider animate-pulse">
          Loading...
        </p>

        {/* Bottom decorative line */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C5A44E] to-transparent opacity-50" />
      </div>
    );
  }

  return <LoaderContent />;
};

export default Loader;
