'use client';

import { useEffect, useRef, useState } from 'react';

export function useCinematicVideo(available: boolean, desktopOnly = false) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [permitted, setPermitted] = useState(false);

  useEffect(() => {
    if (!available || !('IntersectionObserver' in window)) return;
    const motion = window.matchMedia(desktopOnly
      ? '(prefers-reduced-motion: no-preference) and (min-width: 768px)'
      : '(prefers-reduced-motion: no-preference)');
    const update = () => setPermitted(motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, [available, desktopOnly]);

  const renderVideo = available && permitted;
  useEffect(() => {
    const video = videoRef.current;
    if (!renderVideo || !video) return;
    let visible = false;
    const syncPlayback = () => {
      if (visible && !document.hidden) void video.play().catch(() => {});
      else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.15 });
    observer.observe(video);
    document.addEventListener('visibilitychange', syncPlayback);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      video.pause();
    };
  }, [renderVideo]);

  return { videoRef, renderVideo };
}
