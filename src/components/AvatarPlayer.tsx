'use client';

import { useEffect, useRef } from 'react';

interface AvatarPlayerProps {
  src?: string;
  fallbackSrc?: string;
  className?: string;
  autoPlay?: boolean;
}

export default function AvatarPlayer({
  src,
  fallbackSrc = '/images/avatar-fallback.png',
  className = '',
  autoPlay = true,
}: AvatarPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  if (!src) {
    return (
      <div ref={containerRef} className={`relative ${className}`}>
        <img
          src={fallbackSrc}
          alt="Mohammed Anfas"
          className="w-full h-full object-cover rounded-2xl"
          onError={(e) => {
            // If fallback image also fails, show gradient placeholder
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        {/* Glow ring */}
        <div className="absolute inset-0 rounded-2xl ring-2 ring-sky-500/30 pointer-events-none" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        loop={false}
        preload="metadata"
        className="w-full h-full object-cover rounded-2xl"
        onError={() => {
          // Hide video and show fallback on error
          if (videoRef.current) videoRef.current.style.display = 'none';
        }}
      >
        <source src={src} type="video/mp4" />
        <img src={fallbackSrc} alt="Mohammed Anfas" className="w-full h-full object-cover rounded-2xl" />
      </video>
      {/* Glow ring */}
      <div className="absolute inset-0 rounded-2xl ring-2 ring-sky-500/30 pointer-events-none" />
    </div>
  );
}
