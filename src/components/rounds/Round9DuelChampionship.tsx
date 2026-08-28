import React, { useState } from 'react';
import { DuelQuestion, Team } from '../../types';
import { ROUND_9_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { Zap, CheckCircle2, XCircle, ArrowRight, RotateCcw, Flame } from 'lucide-react';

interface Round9Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round9DuelChampionship: React.FC<Round9Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentQuestion: DuelQuestion = ROUND_9_DATA[currentIndex];

  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleSelectOption = (option: DuelQuestion['options'][0]) => {
    if (hasAnswered) return;
    setSelectedOptionId(option.id);
    setHasAnswered(true);

    if (option.isCorrect) {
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
    if (currentIndex < ROUND_9_DATA.length - 1) {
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

  const correctOption = currentQuestion.options.find((o) => o.isCorrect);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header with high energy flame theme */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 rounded-3xl p-5 sm:p-6 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border-2 border-amber-400">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
              <Flame className="w-3.5 h-3.5 fill-current" /> 9. Sayfa / 2X Puan Düellosu
            </span>
            <span className="bg-white/20 text-white text-xs font-black px-2 py-0.5 rounded-full">
              Süper +{currentQuestion.points} Puan!
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <Zap className="w-6 h-6 text-amber-300 fill-amber-300" />
            Şampiyonluk Düellosu: Puanları İkiye Katla!
          </h2>
          <p className="text-xs sm:text-sm text-red-100 font-medium mt-0.5">
            4. sınıf seviyesinde düşündürücü düello soruları. Doğru cevaplayan takım liderliğe uçar!
          </p>
        </div>

        {/* Counter */}
        <div className="bg-black/20 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-200">Düello:</span>
          <span className="text-lg font-black font-heading">
            {currentIndex + 1} / {ROUND_9_DATA.length}
          </span>
        </div>
      </div>

      {/* Main Duel Question Card in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 relative overflow-hidden">
        {/* Background watermark */}
        <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-orange-500 pointer-events-none select-none font-heading">
          ⚔️
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-yellow-200/80 pb-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-slate-800 text-xs font-black">
            <span>Düello Yapan Takım:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-black ${activeTeam.bgGradient}`}>
              {activeTeam.avatar} {activeTeam.name}
            </span>
          </div>

          <span className="text-xs font-black uppercase text-amber-950 bg-yellow-300 px-3.5 py-1 rounded-full shadow-xs">
            ⚡ 2X Puan Değeri (+{currentQuestion.points})
          </span>
        </div>

        {/* Question Text */}
        <div className="bg-amber-50/80 border-4 border-amber-200 rounded-3xl p-5 sm:p-6 space-y-2 shadow-inner">
          {currentQuestion.contextText && (
            <p className="text-xs font-black text-amber-900 uppercase tracking-wider bg-amber-200/70 px-3 py-0.5 rounded-full inline-block">
              {currentQuestion.contextText}
            </p>
          )}
          <h3 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug font-heading">
            {currentQuestion.questionText}
          </h3>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {currentQuestion.options.map((opt) => {
            const isSelected = selectedOptionId === opt.id;
            const isCorrectAnswer = opt.isCorrect;

            return (
              <button
                key={opt.id}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(opt)}
                className={`w-full p-4 sm:p-5 rounded-3xl border-b-4 text-left transition-all flex items-center justify-between gap-3 shadow-xs active:translate-y-0.5 ${
                  hasAnswered
                    ? isCorrectAnswer
                      ? 'bg-emerald-50 border-green-700 ring-4 ring-green-300 scale-[1.01]'
                      : isSelected
                      ? 'bg-rose-50 border-rose-700'
                      : 'bg-slate-50 border-slate-300 opacity-50'
                    : 'bg-white border-slate-200 hover:border-amber-400 hover:bg-amber-50/40 hover:scale-[1.01] active:scale-95'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-8 h-8 rounded-xl font-black text-sm flex items-center justify-center shrink-0 shadow-xs ${
                      hasAnswered
                        ? isCorrectAnswer
                          ? 'bg-green-500 text-white'
                          : isSelected
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-200 text-slate-700'
                        : 'bg-yellow-400 text-amber-950'
                    }`}
                  >
                    {opt.id}
                  </span>
                  <span className="text-xs sm:text-base font-bold text-slate-800 leading-snug">
                    {opt.text}
                  </span>
                </div>

                {hasAnswered && (
                  <div className="shrink-0">
                    {isCorrectAnswer ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                    ) : isSelected ? (
                      <XCircle className="w-6 h-6 text-rose-600" />
                    ) : null}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {hasAnswered && (
          <div
            className={`rounded-3xl p-5 sm:p-6 text-left border-2 animate-in zoom-in-95 duration-200 shadow-md ${
              selectedOptionId === correctOption?.id
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {selectedOptionId === correctOption?.id ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="grow space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg sm:text-xl font-heading">
                    {selectedOptionId === correctOption?.id
                      ? 'MÜTHİŞ! 2X Düello Puanı Takımınıza Eklendi! 🔥'
                      : 'Düello Kaybedildi! 🤔'}
                  </h4>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs">
                    {selectedOptionId === correctOption?.id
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
                <span>Tekrar Çöz</span>
              </button>

              <button
                id="round9-next-btn"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm border-b-4 border-orange-700 shadow-lg transition-all active:scale-95"
              >
                <span>Sonraki Düello Sorusu</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
