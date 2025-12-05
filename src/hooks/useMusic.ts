import { useEffect } from 'react';
import { musicSystem } from '../services/musicSystem';

type MusicTrack = 'menu' | 'mansion' | 'room' | 'game' | 'boss';

export function useMusic(track: MusicTrack | null) {
  useEffect(() => {
    if (track) {
      musicSystem.play(track);
    }

    return () => {
      // Don't stop music on unmount, let it continue
      // Only stop if explicitly needed
    };
  }, [track]);

  return {
    play: (trackName: MusicTrack) => musicSystem.play(trackName),
    stop: () => musicSystem.stop(),
    setVolume: (volume: number) => musicSystem.setVolume(volume),
    setEnabled: (enabled: boolean) => musicSystem.setEnabled(enabled),
  };
}
