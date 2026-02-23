import { useState } from 'react';
import { BookOpen, Mic2, MessageSquare, Laptop } from 'lucide-react';
import AudiobookPlayer from './components/AudiobookPlayer';
import PodcastDemo from './components/PodcastDemo';
import SpeechRefiner from '@/components/SpeechRefiner';

const App = () => {
  const [activeTab, setActiveTab] = useState<'audiobook' | 'podcast' | 'speech'>('audiobook');

  // 模擬數據
  const mockPodcastScript = [
    { role: 'host', content: '歡迎來到 AI 廣播站，今天我們邀請到資深工程師。' },
    { role: 'guest', content: '大家好，很高興能分享 TTS 的前端實作經驗。' }
  ];

  const audiobookSegments = [
    "第一章：深藍。大海的盡頭隱藏著古老的秘密。",
    "第二章：航行。年輕的探險家決定啟程，不顧家人的反對。",
    "第三章：發現。他在珊瑚礁中找到了一顆閃爍的能源核心。"
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="max-w-4xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
          <Laptop className="text-blue-600" /> AI + TTS 實作實驗室
        </h1>
        <p className="text-gray-600 mt-2">前端驅動的語音合成應用展示 (React + TypeScript)</p>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Tab 控制區 */}
        <div className="flex bg-white rounded-t-xl border-b overflow-hidden">
          <button 
            onClick={() => setActiveTab('audiobook')}
            className={`flex-1 p-4 flex items-center justify-center gap-2 transition-colors ${activeTab === 'audiobook' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-gray-50'}`}
          >
            <BookOpen size={20} /> 有聲書
          </button>
          <button 
            onClick={() => setActiveTab('podcast')}
            className={`flex-1 p-4 flex items-center justify-center gap-2 transition-colors ${activeTab === 'podcast' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-gray-50'}`}
          >
            <Mic2 size={20} /> Podcast
          </button>
          <button 
            onClick={() => setActiveTab('speech')}
            className={`flex-1 p-4 flex items-center justify-center gap-2 transition-colors ${activeTab === 'speech' ? 'bg-blue-50 text-blue-600 font-bold' : 'hover:bg-gray-50'}`}
          >
            <MessageSquare size={20} /> 演講優化
          </button>
        </div>

        {/* 內容展示區 */}
        <div className="bg-white p-8 rounded-b-xl shadow-sm border-x border-b">
          {activeTab === 'audiobook' && (
            <section>
              <h2 className="text-xl font-semibold mb-4 text-blue-800">有聲書 (串流與預加載展示)</h2>
              <AudiobookPlayer textSegments={audiobookSegments} />
            </section>
          )}

          {activeTab === 'podcast' && (
            <section>
              <h2 className="text-xl font-semibold mb-4 text-purple-800">Podcast (角色切換狀態機展示)</h2>
              <PodcastDemo script={mockPodcastScript} />
            </section>
          )}

          {activeTab === 'speech' && (
            <section>
              <h2 className="text-xl font-semibold mb-4 text-green-800">演講稿 (AI 即時調校與預聽)</h2>
              <SpeechRefiner />
            </section>
          )}
        </div>
      </main>

      <footer className="max-w-4xl mx-auto mt-8 text-center text-gray-400 text-sm">
        技術棧：Vite / React 18 / Tailwind / Claude 3.5 API
      </footer>
    </div>
  );
};

export default App;