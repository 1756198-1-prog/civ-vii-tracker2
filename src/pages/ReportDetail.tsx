import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Loader2, Calendar, Star, Tag, Wrench, Compass, AlertCircle } from 'lucide-react';
import { mockDailyReports } from '@/mockData';

export default function ReportDetail() {
  const { id } = useParams();
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    // 改為使用靜態資料
    const found = mockDailyReports.find((r: any) => r.id === id);
    if (found) {
      setReport({
        ...found,
        contentObj: typeof found.content === 'string' ? JSON.parse(found.content) : found.content
      });
    }
  }, [id]);

  if (!report) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-zinc-500 gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-amber-500/50" />
        <p className="text-lg font-medium tracking-wide">解析情報檔案中...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <Link to="/archive" className="inline-flex items-center gap-2 text-zinc-400 hover:text-amber-400 font-medium transition-colors group">
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        返回情報庫
      </Link>
      
      <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
        {/* 裝飾性背景光暈 */}
        <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-amber-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <header className="border-b border-white/10 pb-10 mb-10 relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <Calendar className="w-6 h-6 text-amber-500" />
            <span className="text-amber-500 font-bold tracking-widest text-sm uppercase">
              DAILY REPORT
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            {new Date(report.date).toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })} 總覽
          </h1>
          <div className="flex flex-wrap gap-4">
            <span className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl bg-zinc-800 border border-white/5 text-zinc-300">
              <Tag className="w-4 h-4 text-green-400" />
              折扣情報: {report.stats?.discount || 0}
            </span>
            <span className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl bg-zinc-800 border border-white/5 text-zinc-300">
              <Wrench className="w-4 h-4 text-blue-400" />
              更新情報: {report.stats?.update || 0}
            </span>
            <span className="flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-xl bg-zinc-800 border border-white/5 text-zinc-300">
              <Compass className="w-4 h-4 text-purple-400" />
              路線圖: {report.stats?.roadmap || 0}
            </span>
          </div>
        </header>

        <div className="space-y-12 relative z-10">
          {report.contentObj?.highlights && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-amber-500 flex items-center gap-3">
                <Star className="w-6 h-6" />
                今日重點摘要
              </h2>
              <div className="bg-black/30 rounded-3xl p-8 border border-white/5 shadow-inner">
                <ul className="space-y-5">
                  {report.contentObj.highlights.map((h: string, i: number) => (
                    <li key={i} className="flex gap-4 text-zinc-300 leading-relaxed items-start text-lg">
                      <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 text-sm font-bold mt-0.5 border border-amber-500/20">
                        {i + 1}
                      </span>
                      <span className="pt-1">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {report.contentObj?.discounts && report.contentObj.discounts.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-green-400 flex items-center gap-3">
                <Tag className="w-6 h-6" />
                折扣情報
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {report.contentObj.discounts.map((d: any, i: number) => (
                  <div key={i} className="bg-black/30 border border-green-500/20 rounded-3xl p-8 hover:bg-green-500/5 transition-colors group">
                    <h3 className="font-bold text-zinc-300 mb-3 text-lg">{d.platform}</h3>
                    <div className="text-4xl font-black text-green-400 mb-2 group-hover:scale-105 origin-left transition-transform">{d.price}</div>
                    <p className="text-sm font-medium text-zinc-500 flex items-center gap-2 mt-4">
                      <Calendar className="w-4 h-4" />
                      截止日期：{d.endDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {report.contentObj?.updates && report.contentObj.updates.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-blue-400 flex items-center gap-3">
                <Wrench className="w-6 h-6" />
                版本更新
              </h2>
              <div className="space-y-6">
                {report.contentObj.updates.map((u: any, i: number) => (
                  <div key={i} className="bg-black/30 border border-blue-500/20 rounded-3xl p-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 text-blue-400 font-mono text-sm font-bold mb-4 border border-blue-500/20">
                      v {u.version}
                    </div>
                    <p className="text-zinc-300 text-lg leading-relaxed">{u.content}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {report.contentObj?.roadmap && report.contentObj.roadmap.length > 0 && (
            <section className="space-y-6">
              <h2 className="text-2xl font-bold text-purple-400 flex items-center gap-3">
                <Compass className="w-6 h-6" />
                開發路線圖
              </h2>
              <div className="space-y-6">
                {report.contentObj.roadmap.map((r: any, i: number) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 bg-black/30 border border-purple-500/20 rounded-3xl p-6 md:p-8">
                    <div className="text-lg font-black text-purple-400 shrink-0 bg-purple-500/10 px-4 py-2 rounded-xl border border-purple-500/20 inline-block">
                      {r.date}
                    </div>
                    <p className="text-zinc-300 text-lg leading-relaxed">{r.feature}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {report.contentObj?.actions && report.contentObj.actions.length > 0 && (
            <section className="space-y-6 pt-6 border-t border-white/5">
              <h2 className="text-2xl font-bold text-red-400 flex items-center gap-3">
                <AlertCircle className="w-6 h-6" />
                建議行動
              </h2>
              <div className="grid gap-4">
                {report.contentObj.actions.map((a: string, i: number) => (
                  <div key={i} className="flex items-center gap-4 bg-red-950/20 p-5 rounded-2xl border border-red-900/30">
                    <div className="p-2 bg-red-500/20 rounded-lg shrink-0">
                      <AlertCircle className="w-5 h-5 text-red-400" />
                    </div>
                    <span className="text-zinc-200 font-medium text-lg">{a}</span>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
