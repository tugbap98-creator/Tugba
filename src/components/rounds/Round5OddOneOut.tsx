import React, { useState } from 'react';
import { OddOneOutQuestion, Team } from '../../types';
import { ROUND_5_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { HelpCircle, CheckCircle2, XCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface Round5Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round5OddOneOut: React.FC<Round5Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion: OddOneOutQuestion = ROUND_5_DATA[currentIndex];

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleSelect = (optionId: string) => {
    if (hasAnswered) return;
    setSelectedOptionId(optionId);
    setHasAnswered(true);

    const isCorrect = optionId === currentQuestion.correctOptionId;
    if (isCorrect) {
      soundManager.playCorrect();
      onAwardPoints(currentQuestion.points);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    setSelectedOptionId(null);
    setHasAnswered(false);
    if (currentIndex < ROUND_5_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
    onNextTurn();
  };

  const handleReset = () => {
    setSelectedOptionId(null);
    setHasAnswered(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Round Header */}
      <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              5. Sayfa / Hangisi Farklı?
            </span>
            <span className="bg-amber-300 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              +{currentQuestion.points} Puan
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-amber-300" />
            Hangisi Farklı? (Odd One Out)
          </h2>
          <p className="text-xs sm:text-sm text-violet-100 font-medium mt-0.5">
            4 seçenekten 3&apos;ü aynı anlam türündedir. Anlam türü bakımından farklı olanı bulun!
          </p>
        </div>

        {/* Counter */}
        <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
          <span className="text-xs font-bold uppercase tracking-wider text-purple-200">Soru:</span>
          <span className="text-lg font-black font-heading">
            {currentIndex + 1} / {ROUND_5_DATA.length}
          </span>
        </div>
      </div>

      {/* Question Container in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 relative overflow-hidden">
        {/* Background watermark */}
        <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-purple-500 pointer-events-none select-none font-heading">
          🎯
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-yellow-200/80 pb-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-slate-700 text-xs font-black border border-amber-200">
            <span>Yarışan Takım:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-black ${activeTeam.bgGradient}`}>
              {activeTeam.avatar} {activeTeam.name}
            </span>
          </div>

          <span className="text-xs font-black text-amber-900 bg-yellow-300 px-3.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
            4 Seçenekli Karşılaştırma
          </span>
        </div>

        {/* Question Title Box */}
        <div className="bg-amber-50/80 border-4 border-amber-200 rounded-3xl p-5 sm:p-6 shadow-inner">
          <h3 className="text-base sm:text-xl font-black text-slate-800 leading-relaxed font-heading">
            {currentQuestion.title}
          </h3>
        </div>

        {/* 4 Choices Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {currentQuestion.options.map((option) => {
            const isSelected = selectedOptionId === option.id;
            const isCorrectAnswer = option.id === currentQuestion.correctOptionId;

            return (
              <button
                key={option.id}
                disabled={hasAnswered}
                onClick={() => handleSelect(option.id)}
                className={`p-4 sm:p-5 rounded-3xl border-b-4 text-left transition-all flex items-start gap-3.5 shadow-sm relative active:translate-y-0.5 ${
                  hasAnswered
                    ? isCorrectAnswer
                      ? 'bg-emerald-50 border-green-700 ring-4 ring-green-300 scale-[1.02]'
                      : isSelected
                      ? 'bg-rose-50 border-rose-700'
                      : 'bg-slate-50 border-slate-300 opacity-50'
                    : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 hover:scale-[1.01] active:scale-95'
                }`}
              >
                <span
                  className={`w-9 h-9 rounded-2xl font-black text-base flex items-center justify-center shrink-0 shadow-xs ${
                    hasAnswered
                      ? isCorrectAnswer
                        ? 'bg-green-500 text-white'
                        : isSelected
                        ? 'bg-rose-500 text-white'
                        : 'bg-slate-200 text-slate-700'
                      : 'bg-yellow-400 text-amber-950'
                  }`}
                >
                  {option.id}
                </span>

                <div className="grow space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-slate-800 leading-snug">
                    {option.text}
                  </p>
                  {hasAnswered && (
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full inline-block ${
                        option.meaning === 'gercek'
                          ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                          : option.meaning === 'mecaz'
                          ? 'bg-purple-100 text-purple-900 border border-purple-300'
                          : 'bg-sky-100 text-sky-900 border border-sky-300'
                      }`}
                    >
                      {option.meaning === 'gercek'
                        ? '🌱 Gerçek Anlam'
                        : option.meaning === 'mecaz'
                        ? '✨ Mecaz Anlam'
                        : '🔬 Terim Anlam'}
                    </span>
                  )}
                </div>

                {hasAnswered && (
                  <div className="shrink-0">
                    {isCorrectAnswer ? (
                      <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                    ) : isSelected ? (
                      <XCircle className="w-7 h-7 text-rose-600" />
                    ) : null}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback and Explanation */}
        {hasAnswered && (
          <div
            className={`rounded-3xl p-5 sm:p-6 text-left border-2 animate-in zoom-in-95 duration-200 shadow-md ${
              selectedOptionId === currentQuestion.correctOptionId
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {selectedOptionId === currentQuestion.correctOptionId ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="grow space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg sm:text-xl font-heading">
                    {selectedOptionId === currentQuestion.correctOptionId
                      ? 'Tebrikler! Farklı Olanı Doğru Yakaladınız 🎯'
                      : 'Farklı Olan Seçenek: ' + currentQuestion.correctOptionId}
                  </h4>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs">
                    {selectedOptionId === currentQuestion.correctOptionId
                      ? `+${currentQuestion.points} Puan Kazandınız!`
                      : '0 Puan'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800">
                  <strong>Açıklama:</strong> {currentQuestion.explanation}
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
                id="round5-next-btn"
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
