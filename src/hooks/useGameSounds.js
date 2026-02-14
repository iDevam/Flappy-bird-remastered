import { useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';
import { SOUNDS } from '../constants/assets';

export function useGameSounds() {
  const flapRef = useRef(null);
  const hitRef = useRef(null);
  const dieRef = useRef(null);
  const pointRef = useRef(null);

  useEffect(() => {
    const load = async () => {
      const [flap, hit, die, point] = await Promise.all([
        Audio.Sound.createAsync(SOUNDS.flap),
        Audio.Sound.createAsync(SOUNDS.hit),
        Audio.Sound.createAsync(SOUNDS.die),
        Audio.Sound.createAsync(SOUNDS.point),
      ]);
      flapRef.current = flap.sound;
      hitRef.current = hit.sound;
      dieRef.current = die.sound;
      pointRef.current = point.sound;
    };
    load();
    return () => {
      [flapRef, hitRef, dieRef, pointRef].forEach((ref) => {
        if (ref.current) ref.current.unloadAsync();
      });
    };
  }, []);

  const playFlap = useCallback(() => flapRef.current?.replayAsync(), []);
  const playPoint = useCallback(() => pointRef.current?.replayAsync(), []);

  const playGameOver = useCallback(() => {
    if (!hitRef.current || !dieRef.current) return;
    const onHitFinish = (status) => {
      if (status.didJustFinish && !status.isLooping) {
        hitRef.current?.setOnPlaybackStatusUpdate(null);
        dieRef.current?.replayAsync();
      }
    };
    hitRef.current.setOnPlaybackStatusUpdate(onHitFinish);
    hitRef.current.replayAsync();
  }, []);

  return { playFlap, playPoint, playGameOver };
}
