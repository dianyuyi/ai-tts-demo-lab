import { useState } from "react";
import { fetchClaudeScript } from "@/api/aiService";
import { generateSpeech } from '@/utils/ttsProvider';

const SpeechRefiner = () => {
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRefineAndPlay = async () => {
    setIsLoading(true);
    // 1. 呼叫 Claude 進行口語化優化
    const refinedText = await fetchClaudeScript(`幫我把這段話改得更有煽動感：${text}`);
    // 2. 呼叫 TTS
    const url = await generateSpeech(refinedText, 'nova');
    const audio = new Audio(url);
    audio.play();
    setIsLoading(false);
  };

  return (
    <div className="flex gap-4">
      <textarea onChange={(e) => setText(e.target.value)} placeholder="輸入演講草稿..." />
      <button onClick={handleRefineAndPlay} disabled={isLoading}>
        {isLoading ? '優化中...' : 'AI 優化並試聽'}
      </button>
    </div>
  );
};

export default SpeechRefiner;