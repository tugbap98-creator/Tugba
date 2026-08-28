import React, { useState } from 'react';
import { SentenceFillQuestion, Team } from '../../types';
import { ROUND_7_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { PenTool, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface Round7Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round7SentenceCompletion: React.FC<Round7Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem: SentenceFillQuestion = ROUND_7_DATA[currentIndex];

  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleSelectChoice = (choice: SentenceFillQuestion['choices'][0]) => {
    if (hasAnswered) return;
    setSelectedWord(choice.word);
    setHasAnswered(true);

    if (choice.isCorrect) {
      soundManager.playCorrect();
      onAwardPoints(currentItem.points);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    setSelectedWord(null);
    setHasAnswered(false);
    if (currentIndex < ROUND_7_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
    onNextTurn();
  };

  const handleReset = () => {
    setSelectedWord(null);
    setHasAnswered(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-600 via-emerald-600 to-amber-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              7. Sayfa / Cümle Tamamlama
            </span>
            <span className="bg-amber-300 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              +{currentItem.points} Puan
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <PenTool className="w-6 h-6 text-amber-300" />
            Cümle Tamamlama: Hedef Anlamı Oluştur!
          </h2>
          <p className="text-xs sm:text-sm text-teal-100 font-medium mt-0.5">
            Cümleye istenen anlam özelliğini (Mecaz veya Terim) kazandıracak en uygun kelimeyi seçin.
          </p>
        </div>

        {/* Counter */}
        <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-200">Soru:</span>
          <span className="text-lg font-black font-heading">
            {currentIndex + 1} / {ROUND_7_DATA.length}
          </span>
        </div>
      </div>

      {/* Main Box in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 text-center relative overflow-hidden">
        {/* Background watermark */}
        <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-teal-500 pointer-events-none select-none font-heading">
          🧩
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-yellow-200/80 pb-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-slate-700 text-xs font-black border border-amber-200">
            <span>Sıradaki Takım:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-black ${activeTeam.bgGradient}`}>
              {activeTeam.avatar} {activeTeam.name}
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-yellow-300 text-amber-950 border border-yellow-400 px-3.5 py-1 rounded-full text-xs font-black shadow-xs">
            <span>Hedef Anlam:</span>
            <span className="underline decoration-wavy decoration-amber-800">
              {currentItem.meaningLabel}
            </span>
          </div>
        </div>

        {/* Sentence with Blank Space */}
        <div className="bg-amber-50/80 border-4 border-dashed border-amber-200 rounded-3xl p-6 sm:p-8 min-h-[140px] flex items-center justify-center shadow-inner">
          <p className="text-lg sm:text-2xl font-black text-slate-800 leading-relaxed font-heading">
            &ldquo;{currentItem.prefix}{' '}
            <span
              className={`inline-block px-4 py-1.5 rounded-2xl border-2 font-black transition-all ${
                selectedWord
                  ? 'bg-yellow-300 text-amber-950 border-yellow-500 shadow-sm'
                  : 'bg-white text-slate-400 border-dashed border-slate-400 min-w-[120px]'
              }`}
            >
              {selectedWord || '........................'}
            </span>{' '}
            {currentItem.suffix}&rdquo;
          </p>
        </div>

        {/* Choices Grid */}
        <div className="space-y-3">
          <label className="text-xs font-black text-slate-500 uppercase tracking-wider block">
            Boşluğa hangisi gelirse cümleye <strong>{currentItem.meaningLabel}</strong> kazandırır?
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {currentItem.choices.map((choice) => {
              const isSelected = selectedWord === choice.word;
              return (
                <button
                  key={choice.word}
                  disabled={hasAnswered}
                  onClick={() => handleSelectChoice(choice)}
                  className={`p-4 sm:p-5 rounded-3xl border-b-4 font-black text-base sm:text-lg transition-all flex flex-col items-center justify-center gap-1.5 shadow-sm active:translate-y-1 ${
                    hasAnswered
                      ? choice.isCorrect
                        ? 'bg-green-500 text-white border-green-700 ring-4 ring-green-300 scale-105'
                        : isSelected
                        ? 'bg-rose-500 text-white border-rose-700 opacity-80'
                        : 'bg-slate-100 text-slate-400 border-slate-300 opacity-50'
                      : 'bg-white border-slate-200 text-slate-800 hover:border-amber-400 hover:bg-amber-50 hover:scale-105 active:scale-95'
                  }`}
                >
                  <span className="font-heading">&ldquo;{choice.word}&rdquo;</span>
                  <span className="text-[11px] opacity-80 font-bold">
                    {choice.resultingMeaning === 'mecaz'
                      ? '✨ Mecaz Katkısı'
                      : choice.resultingMeaning === 'terim'
                      ? '🔬 Terim Katkısı'
                      : '🌱 Gerçek Anlam'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback */}
        {hasAnswered && (
          <div
            className={`rounded-3xl p-5 sm:p-6 text-left border-2 animate-in zoom-in-95 duration-200 shadow-md ${
              currentItem.choices.find((c) => c.word === selectedWord)?.isCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {currentItem.choices.find((c) => c.word === selectedWord)?.isCorrect ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="grow space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg sm:text-xl font-heading">
                    {currentItem.choices.find((c) => c.word === selectedWord)?.isCorrect
                      ? 'Doğru Kelime Seçimi! 🎉'
                      : 'Hatalı Seçim! 🤔'}
                  </h4>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs">
                    {currentItem.choices.find((c) => c.word === selectedWord)?.isCorrect
                      ? `+${currentItem.points} Puan Kazandınız!`
                      : '0 Puan'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800">
                  <strong>Açıklama:</strong> {currentItem.explanation}
                </p>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-between">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs font-black text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl hover:bg-white/80 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tekrar Dene</span>
              </button>

              <button
                id="round7-next-btn"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm border-b-4 border-orange-700 shadow-lg transition-all active:scale-95"
              >
                <span>Sonraki Soru</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
