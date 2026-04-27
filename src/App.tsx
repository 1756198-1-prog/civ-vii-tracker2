import { HashRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "@/pages/Home";
import History from "@/pages/History";
import ReportDetail from "@/pages/ReportDetail";
import Settings from "@/pages/Settings";
import { Compass, BookOpen, Crown, Settings2 } from "lucide-react";
import { useSettingsStore } from "@/store/settings";

export default function App() {
  const { backgroundColor } = useSettingsStore();

  return (
    <Router>
      <div className={`min-h-screen ${backgroundColor} text-zinc-50 font-sans selection:bg-amber-500/30 transition-colors duration-500`}>
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/30 backdrop-blur-xl">
          <div className="container mx-auto flex h-16 items-center px-6">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-amber-500/20 rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                <Crown className="w-5 h-5 text-amber-500" />
              </div>
              <span className="text-xl font-extrabold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-yellow-600">
                CIV VII
              </span>
              <span className="text-sm font-medium text-zinc-500 hidden sm:inline-block">|</span>
              <span className="text-sm font-medium text-zinc-400 hidden sm:inline-block tracking-widest">情報追蹤站</span>
            </div>
            <nav className="ml-auto flex gap-2">
              <Link to="/" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-300 rounded-full hover:bg-white/5 hover:text-amber-400 transition-all">
                <Compass className="w-4 h-4" />
                <span className="hidden sm:inline">儀表板</span>
              </Link>
              <Link to="/archive" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-300 rounded-full hover:bg-white/5 hover:text-amber-400 transition-all">
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">情報庫</span>
              </Link>
              <div className="w-px h-4 bg-white/10 my-auto mx-1"></div>
              <Link to="/settings" className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-300 rounded-full hover:bg-white/5 hover:text-amber-400 transition-all">
                <Settings2 className="w-4 h-4" />
                <span className="hidden sm:inline">設定</span>
              </Link>
            </nav>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archive" element={<History />} />
            <Route path="/archive/:id" element={<ReportDetail />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </main>
        <footer className="border-t border-white/5 py-12 mt-auto text-center bg-black/20">
          <p className="text-zinc-600 text-sm font-medium tracking-wide">© 2026 文明帝國 VII 情報追蹤系統. AI Generated.</p>
        </footer>
      </div>
    </Router>
  );
}
