'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface AvatarPlayerProps {
  src?: string;
  fallbackSrc?: string;
  className?: string;
  autoPlay?: boolean;
}

export default function AvatarPlayer({
  src,
  fallbackSrc = '/images/avatar.jpg',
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
        <Image
          src={fallbackSrc}
          alt="Mohammed Anfas"
          width={480}
          height={640}
          className="w-full h-full object-cover object-top rounded-2xl"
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
        loop={autoPlay}
        preload="metadata"
        autoPlay={autoPlay}
        className="w-full h-full object-cover rounded-2xl"
        onError={() => {
          // Hide video and show fallback on error
          if (videoRef.current) videoRef.current.style.display = 'none';
        }}
      >
        <source src={src} type="video/mp4" />
        <Image src={fallbackSrc} alt="Mohammed Anfas" width={480} height={640} className="w-full h-full object-cover object-top rounded-2xl" />
      </video>
      {/* Glow ring */}
      <div className="absolute inset-0 rounded-2xl ring-2 ring-sky-500/30 pointer-events-none" />
    </div>
  );
}
