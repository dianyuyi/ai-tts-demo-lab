import React, { useState } from 'react';
import { generateSpeech } from '@/utils/ttsProvider';

type ScriptSegment = {
  script: {
    role?: string;
    content?: string;
  }[]
};

const PodcastDemo = ({ script }: ScriptSegment) => {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const playSegment = async (idx: number) => {
    if (idx >= script.length) {
      setIsPlaying(false);
      return;
    }
    const voice = script?.[idx]?.role === 'host' ? 'shimmer' : 'onyx';
    const audioUrl = await generateSpeech(script?.[idx]?.content, voice);
    const audio = new Audio(audioUrl);
    
    audio.play();
    audio.onended = () => {
      URL.revokeObjectURL(audioUrl); // 記憶體釋放
      setIndex(idx + 1);
      playSegment(idx + 1); // 遞迴播放下一段
    };
  };

  return (
    <div className="border p-4 rounded shadow">
      <h4>正在播放第 {index + 1} 段 (角色: {script[index]?.role})</h4>
      <button onClick={() => { setIsPlaying(true); playSegment(0); }} disabled={isPlaying}>
        {isPlaying ? '播放中...' : '開始 Podcast'}
      </button>
    </div>
  );
};

export default PodcastDemo;