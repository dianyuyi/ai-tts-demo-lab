import { useState, useCallback } from 'react';

export const useAudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudio, setCurrentAudio] = useState<HTMLAudioElement | null>(null);

  const playBlobUrl = useCallback((url: string, onEnded?: () => void) => {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.src = "";
    }

    const audio = new Audio(url);
    setCurrentAudio(audio);
    setIsPlaying(true);

    audio.play();
    audio.onended = () => {
      setIsPlaying(false);
      URL.revokeObjectURL(url);
      if (onEnded) onEnded();
    };

    return audio;
  }, [currentAudio]);

  return { isPlaying, playBlobUrl, stop: () => currentAudio?.pause() };
};