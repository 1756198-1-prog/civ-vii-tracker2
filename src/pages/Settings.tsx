import { Settings as SettingsIcon, Palette, Key, CheckCircle2 } from 'lucide-react';
import { useSettingsStore } from '@/store/settings';
import { useState } from 'react';

const BACKGROUND_OPTIONS = [
  { id: 'bg-zinc-950', name: '曜石黑 (預設)', colorClass: 'bg-zinc-950' },
  { id: 'bg-slate-900', name: '板岩灰', colorClass: 'bg-slate-900' },
  { id: 'bg-stone-950', name: '玄武岩', colorClass: 'bg-stone-950' },
  { id: 'bg-neutral-900', name: '中性黑', colorClass: 'bg-neutral-900' },
  { id: 'bg-blue-950', name: '深淵藍', colorClass: 'bg-blue-950' },
];

export default function Settings() {
  const { backgroundColor, apiKey, setBackgroundColor, setApiKey } = useSettingsStore();
  const [localApiKey, setLocalApiKey] = useState(apiKey);
  const [savedMessage, setSavedMessage] = useState('');

  const handleSaveApiKey = () => {
    setApiKey(localApiKey);
    setSavedMessage('API 金鑰已成功儲存');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10 pb-12">
      <header className="flex items-center gap-4 border-b border-white/10 pb-6">
        <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
          <SettingsIcon className="w-8 h-8 text-amber-500" />
        </div>
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight">系統設定</h1>
          <p className="text-zinc-400 mt-1">自訂您的情報追蹤站體驗</p>
        </div>
      </header>

      <div className="space-y-8">
        {/* 背景顏色設定區塊 */}
        <section className="bg-zinc-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6">
            <Palette className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold text-zinc-100">面板背景主題</h2>
          </div>
          <p className="text-zinc-400 mb-6">選擇最適合您閱讀情報的底色，設定將自動套用並儲存於瀏覽器中。</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {BACKGROUND_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => setBackgroundColor(option.id)}
                className={`group relative flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all overflow-hidden ${
                  backgroundColor === option.id 
                    ? 'border-amber-500 bg-amber-500/5' 
                    : 'border-white/5 hover:border-white/20 hover:bg-white/5'
                }`}
              >
                <div className={`w-12 h-12 rounded-full border border-white/10 shadow-inner ${option.colorClass}`}></div>
                <span className={`text-sm font-medium ${backgroundColor === option.id ? 'text-amber-500' : 'text-zinc-300'}`}>
                  {option.name}
                </span>
                
                {backgroundColor === option.id && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="w-4 h-4 text-amber-500" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* API 金鑰設定區塊 */}
        <section className="bg-zinc-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-sm">
          <div className="flex items-center gap-3 mb-6">
            <Key className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold text-zinc-100">API 金鑰設定</h2>
          </div>
          <p className="text-zinc-400 mb-6 leading-relaxed">
            如需啟用更進階的個人化 AI 分析，您可以在此綁定您專屬的 OpenAI API Key 或外部情報源憑證。
            <br />
            <span className="text-amber-500/80 text-sm">※ 金鑰僅會安全地儲存於您的本地瀏覽器 (LocalStorage) 中，不會回傳至我們的伺服器。</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="password"
              placeholder="sk-..."
              value={localApiKey}
              onChange={(e) => setLocalApiKey(e.target.value)}
              className="flex-1 bg-black/40 border border-white/10 rounded-xl px-5 py-4 text-zinc-200 font-mono focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
            />
            <button
              onClick={handleSaveApiKey}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition-colors shadow-[0_0_20px_rgba(245,158,11,0.2)] hover:shadow-[0_0_30px_rgba(245,158,11,0.4)] whitespace-nowrap"
            >
              儲存金鑰
            </button>
          </div>
          
          {savedMessage && (
            <div className="mt-4 inline-flex items-center gap-2 text-green-400 bg-green-500/10 px-4 py-2 rounded-lg border border-green-500/20 animate-in fade-in slide-in-from-top-2">
              <CheckCircle2 className="w-4 h-4" />
              <span className="text-sm font-medium">{savedMessage}</span>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
