import React from 'react';
import { Volume2, VolumeX, BookOpen, Printer, Trophy, RotateCcw, Sparkles } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface HeaderProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  isSoundOn: boolean;
  onToggleSound: () => void;
  onOpenGuide: () => void;
  onOpenPrint: () => void;
  onOpenScoreEditor: () => void;
  onResetGame: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  isSoundOn,
  onToggleSound,
  onOpenGuide,
  onOpenPrint,
  onOpenScoreEditor,
  onResetGame,
}) => {
  const pageTitles = [
    '1. Hızlı Teşhis',
    '2. Anlam Dedektifi',
    '3. Terim Avcısı',
    '4. Çarkıfelek',
    '5. Hangisi Farklı?',
    '6. Kelime Sepeti',
    '7. Cümle Tamamlama',
    '8. Doğru mu Yanlış mı?',
    '9. 2X Şampiyonluk',
    '10. Büyük Final',
  ];

  return (
    <header className="max-w-7xl mx-auto w-full px-4 pt-4 pb-2 no-print">
      <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-md border-b-4 border-yellow-200 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Brand / Title */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 sm:w-14 sm:h-14 bg-gradient-to-tr from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center text-white text-2xl sm:text-3xl shadow-lg border-2 border-orange-300 shrink-0">
              🏆
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-0.5">
                <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-900 border border-yellow-300">
                  4. Sınıf Türkçe
                </span>
                <span className="text-[10px] sm:text-xs font-bold text-orange-500 hidden sm:inline">
                  • TDK Uyumlu
                </span>
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-orange-600 tracking-tight leading-none font-heading flex items-center gap-1.5">
                KELİME AVCILARI
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500 inline animate-bounce" />
              </h1>
              <p className="text-[11px] sm:text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                Gerçek • Mecaz • Terim Takım Yarışması
              </p>
            </div>
          </div>

          {/* Quick Actions (Sound, Guide, Reset, Score) */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              id="header-sound-btn"
              onClick={onToggleSound}
              title={isSoundOn ? 'Sesi Kapat' : 'Sesi Aç'}
              className="p-2 sm:p-2.5 rounded-2xl bg-amber-50 hover:bg-amber-100 border-2 border-yellow-200 text-slate-700 transition-transform active:scale-95 shadow-xs"
            >
              {isSoundOn ? <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /> : <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />}
            </button>

            <button
              id="header-guide-btn"
              onClick={() => {
                soundManager.playClick();
                onOpenGuide();
              }}
              title="Konu Anlatımı & Kurallar Rehberi"
              className="flex items-center gap-1.5 text-xs font-black px-3 py-2 rounded-2xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border-2 border-indigo-200 transition-transform active:scale-95 shadow-xs"
            >
              <BookOpen className="w-4 h-4 text-indigo-600" />
              <span className="hidden sm:inline">Konu Rehberi</span>
            </button>

            <button
              id="header-print-btn"
              onClick={() => {
                soundManager.playClick();
                onOpenPrint();
              }}
              title="Çalışma Kağıdı & Yazdır"
              className="flex items-center gap-1.5 text-xs font-black px-3 py-2 rounded-2xl bg-amber-50 text-slate-700 hover:bg-amber-100 border-2 border-amber-200 transition-transform active:scale-95 shadow-xs"
            >
              <Printer className="w-4 h-4 text-slate-600" />
              <span className="hidden sm:inline">Yazdır / PDF</span>
            </button>

            <button
              id="header-score-editor-btn"
              onClick={() => {
                soundManager.playClick();
                onOpenScoreEditor();
              }}
              title="Puanları ve Takımları Düzenle"
              className="flex items-center gap-1.5 text-xs font-black px-3 py-2 rounded-2xl bg-amber-400 hover:bg-amber-500 text-slate-950 border-2 border-amber-500 transition-transform active:scale-95 shadow-xs"
            >
              <Trophy className="w-4 h-4 text-amber-950" />
              <span className="hidden sm:inline">Puan Yönetimi</span>
            </button>

            <button
              id="header-reset-btn"
              onClick={() => {
                if (window.confirm('Yarışmayı ve puanları sıfırlamak istediğinize emin misiniz?')) {
                  onResetGame();
                }
              }}
              title="Yarışmayı Sıfırla"
              className="p-2 sm:p-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 border-2 border-rose-200 text-rose-600 transition-transform active:scale-95 shadow-xs"
            >
              <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* 10-Page Interactive Step Bar */}
        <div className="w-full md:w-auto flex items-center justify-start md:justify-center gap-1 sm:gap-1.5 overflow-x-auto py-1 px-1.5 bg-amber-50/90 rounded-2xl border-2 border-yellow-200">
          {Array.from({ length: totalPages }).map((_, idx) => {
            const pageNum = idx + 1;
            const isActive = currentPage === pageNum;
            return (
              <button
                key={pageNum}
                id={`nav-page-${pageNum}-btn`}
                onClick={() => {
                  soundManager.playWhoosh();
                  onPageChange(pageNum);
                }}
                className={`relative px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1 whitespace-nowrap ${
                  isActive
                    ? 'bg-orange-500 text-white shadow-md scale-105 border-b-2 border-orange-700'
                    : 'text-slate-700 hover:text-orange-600 hover:bg-white/80'
                }`}
                title={pageTitles[idx]}
              >
                <span>{pageNum}</span>
                <span className="hidden xl:inline text-[11px] font-bold opacity-90">
                  {pageTitles[idx].split('. ')[1]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

