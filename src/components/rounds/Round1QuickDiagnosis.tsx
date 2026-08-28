import React, { useState } from 'react';
import { QuickQuestion, Team, MeaningType } from '../../types';
import { ROUND_1_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { CheckCircle2, XCircle, Sparkles, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface Round1Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round1QuickDiagnosis: React.FC<Round1Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedMeaning, setSelectedMeaning] = useState<MeaningType | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showTip, setShowTip] = useState(false);

  const question: QuickQuestion = ROUND_1_DATA[currentIndex];

  const handleSelect = (meaning: MeaningType) => {
    if (hasAnswered) return;
    setSelectedMeaning(meaning);
    setHasAnswered(true);

    const isCorrect = meaning === question.correctMeaning;
    if (isCorrect) {
      soundManager.playCorrect();
      onAwardPoints(question.points);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    setSelectedMeaning(null);
    setHasAnswered(false);
    setShowTip(false);
    if (currentIndex < ROUND_1_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
    onNextTurn();
  };

  const handleResetQuestion = () => {
    setSelectedMeaning(null);
    setHasAnswered(false);
    setShowTip(false);
  };

  // Split sentence to highlight target word
  const parts = question.sentence.split(new RegExp(`(${question.highlightedWord})`, 'gi'));

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Round Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              1. Sayfa / Isınma Turu
            </span>
            <span className="bg-amber-300 text-amber-950 text-xs font-black px-2 py-0.5 rounded-full">
              +{question.points} Puan
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading">
            Hızlı Teşhis: Kelime Anlamını Bul!
          </h2>
          <p className="text-xs sm:text-sm text-amber-100 font-medium mt-0.5">
            Cümledeki vurgulanan kelimenin gerçek, mecaz veya terim anlamlı olduğunu seçin.
          </p>
        </div>

        {/* Question Counter */}
        <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-200">Soru:</span>
          <span className="text-lg font-black font-heading">
            {currentIndex + 1} / {ROUND_1_DATA.length}
          </span>
        </div>
      </div>

      {/* Main Question Card in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 text-center relative overflow-hidden">
        {/* Playful background watermark */}
        <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-amber-500 pointer-events-none select-none font-heading">
          ?
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="bg-yellow-400 text-yellow-900 text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest inline-flex items-center gap-1.5 shadow-xs">
            <Sparkles className="w-3.5 h-3.5" /> 1. Soru / Anlam Türü
          </span>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-slate-700 text-xs font-black border border-amber-200">
            <span>Yarışan Takım:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-black ${activeTeam.bgGradient}`}>
              {activeTeam.avatar} {activeTeam.name}
            </span>
          </div>
        </div>

        {/* Sentence with big emphasis */}
        <div className="bg-amber-50/70 border-4 border-dashed border-amber-200 rounded-3xl p-6 sm:p-8 min-h-[140px] flex items-center justify-center shadow-inner">
          <p className="text-xl sm:text-3xl font-extrabold text-slate-800 leading-relaxed font-heading">
            &ldquo;
            {parts.map((part, i) =>
              part.toLowerCase() === question.highlightedWord.toLowerCase() ? (
                <span
                  key={i}
                  className="bg-yellow-300 text-amber-950 px-3 py-1 mx-1 rounded-2xl shadow-sm underline decoration-wavy decoration-rose-500 font-black animate-pulse-glow"
                >
                  {part}
                </span>
              ) : (
                <span key={i}>{part}</span>
              )
            )}
            &rdquo;
          </p>
        </div>

        {/* Tip Toggle Button */}
        {question.tip && !hasAnswered && (
          <div>
            <button
              onClick={() => setShowTip(!showTip)}
              className="inline-flex items-center gap-1.5 text-xs font-black text-amber-800 bg-yellow-100 hover:bg-yellow-200 px-4 py-2 rounded-2xl border-2 border-yellow-300 transition-all active:scale-95 shadow-xs"
            >
              <HelpCircle className="w-4 h-4 text-amber-700" />
              <span>{showTip ? 'İpucunu Gizle' : 'Takım İpucu İste'}</span>
            </button>
            {showTip && (
              <p className="text-xs font-bold text-amber-900 mt-2 bg-amber-50 p-2.5 rounded-xl border border-amber-200 max-w-md mx-auto animate-in fade-in">
                💡 {question.tip}
              </p>
            )}
          </div>
        )}

        {/* 3 Meaning Selection Tactile 3D Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 pt-2">
          {/* GERÇEK */}
          <button
            id="round1-btn-gercek"
            disabled={hasAnswered}
            onClick={() => handleSelect('gercek')}
            className={`p-4 sm:p-5 rounded-3xl font-black text-base sm:text-lg transition-all flex flex-col items-center gap-2 shadow-md active:translate-y-1 ${
              hasAnswered
                ? question.correctMeaning === 'gercek'
                  ? 'bg-green-500 text-white border-b-6 border-green-700 ring-4 ring-green-300 scale-105'
                  : selectedMeaning === 'gercek'
                  ? 'bg-rose-500 text-white border-b-6 border-rose-700 opacity-85'
                  : 'bg-slate-100 text-slate-400 border-b-4 border-slate-200 opacity-50'
                : 'bg-green-500 hover:bg-green-600 border-b-6 sm:border-b-8 border-green-700 active:border-b-0 text-white hover:scale-105 active:scale-95'
            }`}
          >
            <span className="text-3xl">🌱</span>
            <span className="font-heading uppercase tracking-wide">GERÇEK ANLAM</span>
            <span className="text-[11px] font-bold opacity-90">Akla gelen ilk anlam</span>
          </button>

          {/* MECAZ */}
          <button
            id="round1-btn-mecaz"
            disabled={hasAnswered}
            onClick={() => handleSelect('mecaz')}
            className={`p-4 sm:p-5 rounded-3xl font-black text-base sm:text-lg transition-all flex flex-col items-center gap-2 shadow-md active:translate-y-1 ${
              hasAnswered
                ? question.correctMeaning === 'mecaz'
                  ? 'bg-purple-600 text-white border-b-6 border-purple-800 ring-4 ring-purple-300 scale-105'
                  : selectedMeaning === 'mecaz'
                  ? 'bg-rose-500 text-white border-b-6 border-rose-700 opacity-85'
                  : 'bg-slate-100 text-slate-400 border-b-4 border-slate-200 opacity-50'
                : 'bg-purple-500 hover:bg-purple-600 border-b-6 sm:border-b-8 border-purple-700 active:border-b-0 text-white hover:scale-105 active:scale-95'
            }`}
          >
            <span className="text-3xl">✨</span>
            <span className="font-heading uppercase tracking-wide">MECAZ ANLAM</span>
            <span className="text-[11px] font-bold opacity-90">Soyut, benzetmeli anlam</span>
          </button>

          {/* TERİM */}
          <button
            id="round1-btn-terim"
            disabled={hasAnswered}
            onClick={() => handleSelect('terim')}
            className={`p-4 sm:p-5 rounded-3xl font-black text-base sm:text-lg transition-all flex flex-col items-center gap-2 shadow-md active:translate-y-1 ${
              hasAnswered
                ? question.correctMeaning === 'terim'
                  ? 'bg-cyan-600 text-white border-b-6 border-cyan-800 ring-4 ring-cyan-300 scale-105'
                  : selectedMeaning === 'terim'
                  ? 'bg-rose-500 text-white border-b-6 border-rose-700 opacity-85'
                  : 'bg-slate-100 text-slate-400 border-b-4 border-slate-200 opacity-50'
                : 'bg-cyan-500 hover:bg-cyan-600 border-b-6 sm:border-b-8 border-cyan-700 active:border-b-0 text-white hover:scale-105 active:scale-95'
            }`}
          >
            <span className="text-3xl">🔬</span>
            <span className="font-heading uppercase tracking-wide">TERİM ANLAM</span>
            <span className="text-[11px] font-bold opacity-90">Ders / Bilim / Sanat</span>
          </button>
        </div>

        {/* Feedback & Pedagogical Explanation Box */}
        {hasAnswered && (
          <div
            className={`rounded-3xl p-5 sm:p-6 text-left border-2 animate-in zoom-in-95 duration-200 shadow-md ${
              selectedMeaning === question.correctMeaning
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {selectedMeaning === question.correctMeaning ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="grow space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg sm:text-xl font-heading">
                    {selectedMeaning === question.correctMeaning
                      ? 'Harika! Doğru Cevap 🎉'
                      : 'Dikkat! Yanlış Seçenek 🤔'}
                  </h4>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs">
                    {selectedMeaning === question.correctMeaning
                      ? `+${question.points} Puan Kazandınız!`
                      : '0 Puan'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800">
                  <strong>Açıklama:</strong> {question.explanation}
                </p>
              </div>
            </div>

            {/* Next / Retry Controls */}
            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={handleResetQuestion}
                className="flex items-center gap-1.5 text-xs font-black text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl hover:bg-white/80 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tekrar Dene</span>
              </button>

              <button
                id="round1-next-btn"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm border-b-4 border-orange-700 shadow-lg transition-all active:scale-95"
              >
                <span>Sonraki Soru / Sıradaki Takım</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
