import { useEffect, useRef } from 'react';

const sounds = {
  '/': '/sounds/cinematic-ambience.mp3',
  '/journey': '/sounds/piano-ambience.mp3',
  '/beyond': '/sounds/mountain-wind.mp3',
  '/next': '/sounds/arctic-ambience.mp3'
};

export default function AmbientAudio({ enabled }) {
  const audioRef = useRef(null);
  const currentPath = window.location.pathname;
  const src = sounds[currentPath] || '/sounds/cinematic-ambience.mp3';

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.muted = !enabled;
    if (enabled) {
      audioRef.current.play().catch(() => {});
    } else {
      audioRef.current.pause();
    }
  }, [enabled, src]);

  return (
    <audio ref={audioRef} loop src={src} preload="auto" volume="0.12" />
  );
}
