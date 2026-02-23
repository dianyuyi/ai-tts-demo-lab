import React, { useState, useEffect } from 'react';
import { generateSpeech } from '@/utils/ttsProvider';
import { useAudioPlayer } from '@/hooks/useAudioPlayer';

const AudiobookPlayer = ({ textSegments }: { textSegments: string[] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [preloadMap, setPreloadMap] = useState<Record<number, string>>({});
  const { isPlaying, playBlobUrl } = useAudioPlayer();

  // 核心邏輯：預加載下一段
  const preloadNext = async (index: number) => {
    const nextIdx = index + 1;
    if (nextIdx < textSegments.length && !preloadMap[nextIdx]) {
      console.log(`正在預加載第 ${nextIdx} 段...`);
      const url = await generateSpeech(textSegments[nextIdx]);
      setPreloadMap(prev => ({ ...prev, [nextIdx]: url }));
    }
  };

  const handleStart = async () => {
    // 播放當前段落
    let currentUrl = preloadMap[currentIndex];
    if (!currentUrl) {
      currentUrl = await generateSpeech(textSegments[currentIndex]);
    }

    playBlobUrl(currentUrl, () => {
      // 當目前段落結束時，自動跳下一段
      if (currentIndex < textSegments.length - 1) {
        setCurrentIndex(prev => prev + 1);
      }
    });

    // 觸發下一段的預加載
    preloadNext(currentIndex);
  };

  useEffect(() => {
    if (currentIndex > 0) handleStart(); // 自動連續播放
  }, [currentIndex]);

  return (
    <div className="p-6 bg-slate-50 border rounded-lg">
      <h3 className="font-bold">有聲書播放器</h3>
      <div className="my-4 p-4 bg-white border">
        <p className="text-gray-400 text-sm">當前進度: {currentIndex + 1} / {textSegments.length}</p>
        <p className="text-lg">{textSegments[currentIndex]}</p>
      </div>
      
      <button 
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={handleStart} 
        disabled={isPlaying}
      >
        {isPlaying ? '播放中 (下一段已就緒)' : '開始閱讀'}
      </button>
    </div>
  );
};

export default AudiobookPlayer;