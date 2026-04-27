import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Tag, Wrench, ChevronRight } from 'lucide-react';
import { mockDailyReports } from '@/mockData';

interface Report {
  id: string;
  date: string;
  content: string;
  stats: any;
}

export default function History() {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    // 改為使用靜態資料
    setReports(mockDailyReports);
  }, []);

  return (
    <div className="space-y-12 max-w-5xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-3 flex items-center gap-3">
            <BookOpen className="w-8 h-8 text-amber-500" />
            情報庫
          </h1>
          <p className="text-zinc-400 font-medium">回顧《文明帝國 VII》的歷史情報與更新軌跡</p>
        </div>
      </div>

      <div className="grid gap-6">
        {reports.map(report => {
          let contentObj: any = {};
          try {
            contentObj = JSON.parse(report.content);
          } catch (e) {}

          return (
            <Link
              key={report.id}
              to={`/archive/${report.id}`}
              className="group block bg-zinc-900/40 border border-white/5 rounded-3xl p-6 md:p-8 hover:bg-zinc-800/40 hover:border-amber-500/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/0 group-hover:bg-amber-500 transition-colors"></div>
              
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-zinc-800 rounded-xl border border-white/5 group-hover:border-amber-500/20 transition-colors">
                    <Calendar className="w-5 h-5 text-amber-500" />
                  </div>
                  <h2 className="text-xl font-bold text-zinc-100 group-hover:text-amber-400 transition-colors">
                    {new Date(report.date).toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })} 戰報
                  </h2>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-lg text-xs font-bold text-green-400">
                    <Tag className="w-3.5 h-3.5" />
                    折扣: {report.stats?.discount || 0}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs font-bold text-blue-400">
                    <Wrench className="w-3.5 h-3.5" />
                    更新: {report.stats?.update || 0}
                  </span>
                </div>
              </div>
              
              {contentObj.highlights && (
                <div className="bg-black/20 rounded-2xl p-5 border border-white/5">
                  <ul className="space-y-2">
                    {contentObj.highlights.slice(0, 2).map((h: string, i: number) => (
                      <li key={i} className="flex gap-3 text-zinc-400 text-sm">
                        <span className="text-amber-500/50 mt-0.5">•</span>
                        <span className="line-clamp-1">{h}</span>
                      </li>
                    ))}
                    {contentObj.highlights.length > 2 && (
                      <li className="text-zinc-600 text-xs font-medium pl-5">
                        以及更多情報...
                      </li>
                    )}
                  </ul>
                </div>
              )}

              <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                <ChevronRight className="w-6 h-6 text-amber-500" />
              </div>
            </Link>
          );
        })}
      </div>
      
      {reports.length === 0 && (
        <div className="text-center text-zinc-500 py-20 bg-zinc-900/40 rounded-3xl border border-dashed border-white/10">
          <BookOpen className="w-12 h-12 mx-auto mb-4 text-zinc-700" />
          <p className="text-lg">目前沒有歷史報告記錄</p>
        </div>
      )}
    </div>
  );
}
