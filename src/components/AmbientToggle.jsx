import { Volume2, VolumeX } from 'lucide-react';

export default function AmbientToggle({ enabled, toggleAmbient }) {
  return (
    <button
      type="button"
      onClick={toggleAmbient}
      className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition duration-300 hover:border-gold/40 hover:bg-gold/10 focus:outline-none focus:ring-2 focus:ring-gold/30"
      aria-label={enabled ? 'Disable ambient sound' : 'Enable ambient sound'}
    >
      {enabled ? <Volume2 className="h-5 w-5 text-gold" /> : <VolumeX className="h-5 w-5" />}
    </button>
  );
}
