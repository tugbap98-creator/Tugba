import React, { useState } from 'react';
import { TrueFalseCard, Team } from '../../types';
import { ROUND_8_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { Check, X, CheckCircle2, XCircle, ArrowRight, RotateCcw, ShieldCheck } from 'lucide-react';

interface Round8Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round8TrueFalseCards: React.FC<Round8Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentCard: TrueFalseCard = ROUND_8_DATA[currentIndex];

  const [userDecision, setUserDecision] = useState<boolean | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const handleDecision = (decision: boolean) => {
    if (hasAnswered) return;
    setUserDecision(decision);
    setHasAnswered(true);

    const isCorrect = decision === currentCard.isClaimCorrect;
    if (isCorrect) {
      soundManager.playCorrect();
      onAwardPoints(currentCard.points);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    setUserDecision(null);
    setHasAnswered(false);
    if (currentIndex < ROUND_8_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
    onNextTurn();
  };

  const handleReset = () => {
    setUserDecision(null);
    setHasAnswered(false);
  };

  const isUserCorrect = userDecision === currentCard.isClaimCorrect;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-600 to-rose-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              8. Sayfa / Doğru mu Yanlış mı?
            </span>
            <span className="bg-amber-300 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              +{currentCard.points} Puan
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-amber-300" />
            Doğru mu Yanlış mı? Kararını Ver!
          </h2>
          <p className="text-xs sm:text-sm text-orange-100 font-medium mt-0.5">
            Karttaki cümlenin anlam türü ile ilgili verilen iddiayı inceleyin ve kararınızı verin.
          </p>
        </div>

        {/* Counter */}
        <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-200">Kart:</span>
          <span className="text-lg font-black font-heading">
            {currentIndex + 1} / {ROUND_8_DATA.length}
          </span>
        </div>
      </div>

      {/* Main Card in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 text-center relative overflow-hidden">
        {/* Background watermark */}
        <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-emerald-500 pointer-events-none select-none font-heading">
          ⚖️
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-yellow-200/80 pb-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-slate-700 text-xs font-black border border-amber-200">
            <span>Yarışan Takım:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-black ${activeTeam.bgGradient}`}>
              {activeTeam.avatar} {activeTeam.name}
            </span>
          </div>

          <span className="text-xs font-black text-amber-900 bg-yellow-300 px-3.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
            Hızlı Karar Verme
          </span>
        </div>

        {/* Statement Box */}
        <div className="bg-amber-50/80 border-4 border-amber-200 rounded-3xl p-6 sm:p-8 space-y-2 shadow-inner">
          <span className="text-xs font-black uppercase tracking-wider text-amber-900 bg-amber-200/70 px-3 py-0.5 rounded-full inline-block">
            İddia Kartı
          </span>
          <h3 className="text-lg sm:text-2xl font-black text-slate-900 leading-relaxed font-heading pt-1">
            {currentCard.statement}
          </h3>
        </div>

        {/* Big D (Doğru) vs Y (Yanlış) Tactile 3D Buttons */}
        <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto pt-2">
          {/* DOĞRU BUTTON */}
          <button
            id="round8-btn-true"
            disabled={hasAnswered}
            onClick={() => handleDecision(true)}
            className={`p-5 sm:p-6 rounded-3xl border-b-6 font-black transition-all flex flex-col items-center justify-center gap-2 shadow-md active:translate-y-1 ${
              hasAnswered
                ? currentCard.isClaimCorrect
                  ? 'bg-green-500 text-white border-green-700 ring-4 ring-green-300 scale-105'
                  : userDecision === true
                  ? 'bg-rose-500 text-white border-rose-700'
                  : 'bg-slate-100 text-slate-400 border-slate-300 opacity-50'
                : 'bg-emerald-50 text-emerald-950 border-green-400 hover:bg-green-500 hover:text-white hover:border-green-700 hover:scale-105 active:scale-95'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-white/40 flex items-center justify-center text-3xl font-black shadow-xs">
              <Check className="w-8 h-8 stroke-[3]" />
            </div>
            <span className="text-xl sm:text-2xl font-heading font-black">DOĞRU</span>
            <span className="text-xs font-bold opacity-80">(İddia Doğrudur)</span>
          </button>

          {/* YANLIŞ BUTTON */}
          <button
            id="round8-btn-false"
            disabled={hasAnswered}
            onClick={() => handleDecision(false)}
            className={`p-5 sm:p-6 rounded-3xl border-b-6 font-black transition-all flex flex-col items-center justify-center gap-2 shadow-md active:translate-y-1 ${
              hasAnswered
                ? !currentCard.isClaimCorrect
                  ? 'bg-green-500 text-white border-green-700 ring-4 ring-green-300 scale-105'
                  : userDecision === false
                  ? 'bg-rose-500 text-white border-rose-700'
                  : 'bg-slate-100 text-slate-400 border-slate-300 opacity-50'
                : 'bg-rose-50 text-rose-950 border-rose-400 hover:bg-rose-500 hover:text-white hover:border-rose-700 hover:scale-105 active:scale-95'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-white/40 flex items-center justify-center text-3xl font-black shadow-xs">
              <X className="w-8 h-8 stroke-[3]" />
            </div>
            <span className="text-xl sm:text-2xl font-heading font-black">YANLIŞ</span>
            <span className="text-xs font-bold opacity-80">(İddia Yanlıştır)</span>
          </button>
        </div>

        {/* Feedback */}
        {hasAnswered && (
          <div
            className={`rounded-3xl p-5 sm:p-6 text-left border-2 animate-in zoom-in-95 duration-200 shadow-md ${
              isUserCorrect
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {isUserCorrect ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="grow space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg sm:text-xl font-heading">
                    {isUserCorrect ? 'Doğru Karar! 🎉' : 'Dikkat! Yanlış Karar verdiniz. 🤔'}
                  </h4>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs">
                    {isUserCorrect
                      ? `+${currentCard.points} Puan Kazandınız!`
                      : '0 Puan'}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800">
                  <strong>Açıklama:</strong> {currentCard.explanation}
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
                id="round8-next-btn"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm border-b-4 border-orange-700 shadow-lg transition-all active:scale-95"
              >
                <span>Sonraki Kart</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
