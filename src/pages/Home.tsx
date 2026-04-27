import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Loader2, CheckCircle2, ChevronRight, Zap, Flame, Clock } from 'lucide-react';
import { mockDailyReports, mockGameInfos } from '@/mockData';

interface GameInfo {
  id: string;
  type: string;
  title: string;
  summary: string;
  source: string;
  publishedAt: string;
  relevanceScore: number;
}

export default function Home() {
  const [latestReport, setLatestReport] = useState<any>(null);
  const [recentInfos, setRecentInfos] = useState<GameInfo[]>([]);
  const [email, setEmail] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sendStatus, setSendStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  useEffect(() => {
    // 改為使用靜態資料
    const latest = mockDailyReports[0];
    if (latest) {
      setLatestReport({
        ...latest,
        contentObj: typeof latest.content === 'string' ? JSON.parse(latest.content) : latest.content
      });
    }
    
    setRecentInfos(mockGameInfos.slice(0, 5));
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsSending(true);
    setSendStatus(null);
    
    if (window.location.protocol === 'file:') {
      setSendStatus({ type: 'error', msg: '離線 HTML 版本無法發送信件，請以伺服器模式開啟網站' });
      setIsSending(false);
      return;
    }

    try {
      const res = await fetch('/api/reports/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const text = await res.text();
      const data = text ? JSON.parse(text) : {};

      if (!res.ok) {
        throw new Error(data?.error || `HTTP error! status: ${res.status}`);
      }

      setSendStatus({ type: 'success', msg: data?.message || `情報已發送至 ${email}` });
      setEmail('');
    } catch (err: any) {
      const msg = typeof err?.message === 'string' ? err.message : '寄信失敗';
      setSendStatus({ type: 'error', msg });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-16 pb-12">
      {/* 英雄區塊 */}
      <section className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-white/5 p-8 md:p-16 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/30 via-zinc-900/0 to-zinc-950/80 pointer-events-none"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-500/10 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-amber-400 text-xs font-semibold tracking-wider mb-8">
              <Zap className="w-3.5 h-3.5" />
              <span>自動化情報分析系統啟動中</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white mb-6 leading-[1.1]">
              掌握帝國的<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-500 to-yellow-600">最新脈動</span>
            </h1>
            <p className="text-lg text-zinc-400 mb-10 leading-relaxed font-medium">
              AI 每日自動彙整 Steam、官方網站與社群論壇的最新情報，為您提供最精準的折扣、更新與開發路線圖摘要。
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <Link to="/archive" className="inline-flex items-center gap-2 justify-center px-8 py-4 text-sm font-bold text-zinc-950 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full hover:from-amber-300 hover:to-amber-400 transition-all shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] hover:-translate-y-0.5">
                探索情報庫
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* 郵件發送區塊 */}
          <div className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/0 via-amber-500/50 to-amber-500/0"></div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-amber-500/10 rounded-xl">
                <Mail className="w-6 h-6 text-amber-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-100">訂閱每日戰報</h3>
                <p className="text-sm text-zinc-500 mt-1">直接發送最新情報至您的信箱</p>
              </div>
            </div>

            <form onSubmit={handleSubscribe} className="space-y-4">
              <div>
                <input
                  type="email"
                  placeholder="輸入您的 Gmail 帳戶..."
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-zinc-900/50 border border-white/10 rounded-xl px-5 py-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={isSending || !email}
                className="w-full relative overflow-hidden group bg-zinc-800 hover:bg-zinc-700 text-white font-semibold rounded-xl px-5 py-4 transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-white/5 hover:border-white/10"
              >
                {isSending ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    發送中...
                  </span>
                ) : (
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    發送測試報告
                  </span>
                )}
              </button>
            </form>

            {sendStatus && (
              <div className={`mt-4 p-4 rounded-xl flex items-start gap-3 text-sm font-medium animate-in slide-in-from-bottom-2 ${
                sendStatus.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
              }`}>
                {sendStatus.type === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                <p>{sendStatus.msg}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 最新報告區塊 */}
        <section className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-3">
            <Flame className="w-6 h-6 text-amber-500" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">今日戰報</h2>
          </div>
          
          {latestReport ? (
            <div className="group bg-zinc-900/40 border border-white/5 hover:border-amber-500/20 rounded-[2rem] p-8 md:p-10 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:bg-amber-500/10 transition-colors"></div>
              
              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
                  <span className="text-sm font-bold tracking-wider text-amber-500 bg-amber-500/10 border border-amber-500/20 px-4 py-1.5 rounded-full">
                    {new Date(latestReport.date).toLocaleDateString('zh-TW')}
                  </span>
                  <Link to={`/archive/${latestReport.id}`} className="text-sm font-medium text-zinc-400 hover:text-amber-400 transition-colors flex items-center gap-1">
                    完整報告 <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
                
                {latestReport.contentObj?.highlights && (
                  <div className="space-y-5">
                    <h3 className="text-lg font-bold text-zinc-200">✨ AI 提煉亮點</h3>
                    <ul className="space-y-4">
                      {latestReport.contentObj.highlights.map((h: string, i: number) => (
                        <li key={i} className="flex gap-4 text-zinc-400 leading-relaxed items-start">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-amber-500 text-xs font-bold mt-0.5 border border-white/5">
                            {i + 1}
                          </span>
                          <span className="pt-0.5">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-zinc-900/40 border border-white/5 rounded-[2rem] p-12 text-center text-zinc-500 flex flex-col items-center justify-center gap-4">
              <Loader2 className="w-8 h-8 animate-spin text-zinc-700" />
              <p>情報解析中...</p>
            </div>
          )}
        </section>

        {/* 即時情報區塊 */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-zinc-500" />
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">即時動態</h2>
          </div>
          
          <div className="space-y-4">
            {recentInfos.map(info => (
              <div key={info.id} className="bg-zinc-900/40 backdrop-blur-sm border border-white/5 rounded-2xl p-6 hover:bg-zinc-800/50 hover:border-amber-500/30 transition-all duration-300 group cursor-pointer">
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-md tracking-wide ${
                    info.type === 'DISCOUNT' ? 'bg-green-500/10 text-green-400' :
                    info.type === 'UPDATE' ? 'bg-blue-500/10 text-blue-400' :
                    'bg-purple-500/10 text-purple-400'
                  }`}>
                    {info.type}
                  </span>
                  <span className="text-xs font-medium text-zinc-500">
                    {new Date(info.publishedAt).toLocaleDateString('zh-TW', { month: 'short', day: 'numeric' })}
                  </span>
                </div>
                <h4 className="font-bold text-zinc-200 mb-2 group-hover:text-amber-400 transition-colors leading-snug">
                  {info.title}
                </h4>
                <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">
                  {info.summary}
                </p>
              </div>
            ))}
            {recentInfos.length === 0 && (
              <div className="text-center text-zinc-600 py-12 border border-dashed border-white/10 rounded-2xl">
                暫無最新動態
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
