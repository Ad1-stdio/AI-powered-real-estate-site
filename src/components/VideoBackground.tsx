import { useEffect, useRef } from 'react';

export const VideoBackground = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadeAnimationRef = useRef<number | null>(null);
  const fadingOutRef = useRef<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Reset properties
    video.style.opacity = '0';
    fadingOutRef.current = false;

    // Fade function
    const fadeTo = (targetOpacity: number, duration = 250, callback?: () => void) => {
      if (fadeAnimationRef.current) {
        cancelAnimationFrame(fadeAnimationRef.current);
      }

      const startOpacity = parseFloat(video.style.opacity || '0');
      const startTime = performance.now();

      const animate = (currentTime: number) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Linear interpolation from startOpacity to targetOpacity
        const currentOpacity = startOpacity + (targetOpacity - startOpacity) * progress;
        video.style.opacity = currentOpacity.toString();

        if (progress < 1) {
          fadeAnimationRef.current = requestAnimationFrame(animate);
        } else {
          fadeAnimationRef.current = null;
          if (callback) callback();
        }
      };

      fadeAnimationRef.current = requestAnimationFrame(animate);
    };

    const handleLoadedData = () => {
      // Start playback and fade in
      video.play().catch(e => console.log('Autoplay prevented:', e));
      fadeTo(1);
    };

    const handleTimeUpdate = () => {
      // 0.55 seconds remain before video end
      if (!fadingOutRef.current && video.duration - video.currentTime <= 0.55) {
        fadingOutRef.current = true;
        fadeTo(0, 250);
      }
    };

    const handleEnded = () => {
      video.style.opacity = '0';
      
      // 100ms delay before reset, play, and fade back in
      setTimeout(() => {
        video.currentTime = 0;
        fadingOutRef.current = false;
        video.play().then(() => {
          fadeTo(1, 250);
        }).catch(e => console.log('Playback prevented on loop:', e));
      }, 100);
    };

    video.addEventListener('loadeddata', handleLoadedData);
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    // Initial load check if already loaded
    if (video.readyState >= 2) {
      handleLoadedData();
    }

    return () => {
      video.removeEventListener('loadeddata', handleLoadedData);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      if (fadeAnimationRef.current) {
        cancelAnimationFrame(fadeAnimationRef.current);
      }
    };
  }, []);

  return (
    <div className="video-container">
      <video
        ref={videoRef}
        src="/bg.mp4"
        className="video-element"
        muted
        playsInline
      />
    </div>
  );
};
