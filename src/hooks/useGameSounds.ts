import { useSound } from '../contexts/SoundContext';
import { gameSounds } from '../services/gameSounds';

export function useGameSounds() {
  const { playSound } = useSound();

  return {
    click: () => playSound(() => gameSounds.click()),
    success: () => playSound(() => gameSounds.success()),
    error: () => playSound(() => gameSounds.error()),
    ghost: () => playSound(() => gameSounds.ghost()),
    collect: () => playSound(() => gameSounds.collect()),
    gameOver: () => playSound(() => gameSounds.gameOver()),
    victory: () => playSound(() => gameSounds.victory()),
    type: () => playSound(() => gameSounds.type()),
    whoosh: () => playSound(() => gameSounds.whoosh()),
    hit: () => playSound(() => gameSounds.hit()),
    combo: (n: number) => playSound(() => gameSounds.combo(n)),
    tick: () => playSound(() => gameSounds.tick()),
    warning: () => playSound(() => gameSounds.warning()),
    powerUp: () => playSound(() => gameSounds.powerUp()),
    reveal: () => playSound(() => gameSounds.reveal()),
    flag: () => playSound(() => gameSounds.flag()),
    explosion: () => playSound(() => gameSounds.explosion()),
    hover: () => playSound(() => gameSounds.hover()),
    doorCreak: () => playSound(() => gameSounds.doorCreak()),
    pageTransition: () => playSound(() => gameSounds.pageTransition()),
    notification: () => playSound(() => gameSounds.notification()),
    eerieWind: () => playSound(() => gameSounds.eerieWind()),
    ambientCreak: () => playSound(() => gameSounds.ambientCreak()),
  };
}
