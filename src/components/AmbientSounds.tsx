import { useEffect } from 'react';
import { useGameSounds } from '../hooks/useGameSounds';

interface AmbientSoundsProps {
  type?: 'mansion' | 'room' | 'menu';
}

export default function AmbientSounds({ type = 'menu' }: AmbientSoundsProps) {
  const sounds = useGameSounds();

  useEffect(() => {
    // Play ambient sounds at random intervals
    const intervals: NodeJS.Timeout[] = [];

    if (type === 'mansion') {
      // Creepy mansion sounds
      const creakInterval = setInterval(() => {
        if (Math.random() > 0.7) {
          sounds.ambientCreak();
        }
      }, 8000);

      const windInterval = setInterval(() => {
        if (Math.random() > 0.6) {
          sounds.eerieWind();
        }
      }, 15000);

      intervals.push(creakInterval, windInterval);
    } else if (type === 'room') {
      // Subtle room ambience
      const creakInterval = setInterval(() => {
        if (Math.random() > 0.8) {
          sounds.ambientCreak();
        }
      }, 12000);

      intervals.push(creakInterval);
    }

    return () => {
      intervals.forEach(interval => clearInterval(interval));
    };
  }, [type]);

  return null; // This component doesn't render anything
}
