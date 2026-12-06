import { useEffect } from 'react';
import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { useStore } from '@/lib/StoreContext';

const SNOW_TRACK = require('@/assets/audio/snow-trac.mp3');

export function BackgroundMusic() {
  const { data } = useStore();
  const shouldPlay = data.profile.winterMode && data.profile.musicEnabled;
  const player = useAudioPlayer(SNOW_TRACK);

  useEffect(() => {
    void setAudioModeAsync({ playsInSilentMode: true, shouldPlayInBackground: false }).catch(() => undefined);
  }, []);

  useEffect(() => {
    player.loop = true;
    player.volume = 0.6;
    if (shouldPlay) {
      player.play();
    } else {
      player.pause();
    }
  }, [player, shouldPlay]);

  return null;
}
