import React, { useState } from 'react';
import { TermItem, Team } from '../../types';
import { ROUND_3_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Compass } from 'lucide-react';

interface Round3Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round3TermHunter: React.FC<Round3Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const currentItem: TermItem = ROUND_3_DATA[currentIndex];

  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  const availableFields: { name: TermItem['field']; icon: string; color: string }[] = [
    { name: 'Matematik', icon: '📐', color: 'border-blue-300 hover:bg-blue-50 text-blue-900' },
    { name: 'Fen Bilimleri', icon: '🧪', color: 'border-emerald-300 hover:bg-emerald-50 text-emerald-900' },
    { name: 'Müzik', icon: '🎵', color: 'border-pink-300 hover:bg-pink-50 text-pink-900' },
    { name: 'Türkçe', icon: '📚', color: 'border-amber-300 hover:bg-amber-50 text-amber-900' },
    { name: 'Spor', icon: '⚽', color: 'border-orange-300 hover:bg-orange-50 text-orange-900' },
    { name: 'Tiyatro', icon: '🎭', color: 'border-purple-300 hover:bg-purple-50 text-purple-900' },
    { name: 'Coğrafya', icon: '🌍', color: 'border-teal-300 hover:bg-teal-50 text-teal-900' },
  ];

  const handleSelectField = (fieldName: string) => {
    if (hasAnswered) return;
    setSelectedField(fieldName);
    setHasAnswered(true);

    const isCorrect = fieldName === currentItem.field;
    if (isCorrect) {
      soundManager.playCorrect();
      onAwardPoints(15);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    setSelectedField(null);
    setHasAnswered(false);
    if (currentIndex < ROUND_3_DATA.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
    onNextTurn();
  };

  const handleReset = () => {
    setSelectedField(null);
    setHasAnswered(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Round Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              3. Sayfa / Terim Avcısı
            </span>
            <span className="bg-amber-300 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              +15 Puan
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <Compass className="w-6 h-6 text-amber-300" />
            Terim Avcısı: Hangi Dersin / Alanın Terimi?
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 font-medium mt-0.5">
            Verilen terim anlamlı sözcüğün ait olduğu bilim, sanat veya spor dalını bulun.
          </p>
        </div>

        {/* Counter */}
        <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
          <span className="text-xs font-bold uppercase tracking-wider text-teal-200">Terim:</span>
          <span className="text-lg font-black font-heading">
            {currentIndex + 1} / {ROUND_3_DATA.length}
          </span>
        </div>
      </div>

      {/* Main Term Question Card in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 text-center relative overflow-hidden">
        {/* Background watermark */}
        <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-emerald-500 pointer-events-none select-none font-heading">
          🧭
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="bg-yellow-400 text-yellow-900 text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest inline-flex items-center gap-1.5 shadow-xs">
            <Compass className="w-3.5 h-3.5" /> 3. Sayfa / Terim Avı
          </span>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-50 text-slate-700 text-xs font-black border border-amber-200">
            <span>Sıradaki Takım:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white text-[11px] font-black ${activeTeam.bgGradient}`}>
              {activeTeam.avatar} {activeTeam.name}
            </span>
          </div>
        </div>

        {/* Target Term Spotlight Box */}
        <div className="bg-amber-50/80 border-4 border-amber-200 rounded-3xl p-6 sm:p-8 space-y-2 shadow-inner">
          <span className="text-xs font-extrabold uppercase tracking-wider text-orange-700 bg-yellow-200/80 px-3.5 py-1 rounded-full inline-block border border-yellow-300">
            İncelenecek Terim
          </span>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-900 font-heading">
            &ldquo;{currentItem.term}&rdquo;
          </h3>
          <p className="text-sm sm:text-base text-slate-700 font-bold italic mt-2">
            Örnek Cümle: &quot;{currentItem.sentence}&quot;
          </p>
        </div>

        {/* Field Selection Badges Grid */}
        <div className="space-y-3 text-left">
          <label className="text-xs font-black text-slate-500 uppercase tracking-wider block text-center">
            Bu terim hangi bilim, sanat veya spor dalına aittir?
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
            {availableFields.map((field) => {
              const isSelected = selectedField === field.name;
              const isTargetField = currentItem.field === field.name;

              return (
                <button
                  key={field.name}
                  disabled={hasAnswered}
                  onClick={() => handleSelectField(field.name)}
                  className={`p-3.5 sm:p-4 rounded-2xl border-b-4 font-black text-xs sm:text-sm transition-all flex flex-col items-center justify-center gap-1.5 shadow-sm active:translate-y-1 ${
                    hasAnswered
                      ? isTargetField
                        ? 'bg-green-500 text-white border-green-700 ring-4 ring-green-300 scale-105'
                        : isSelected
                        ? 'bg-rose-500 text-white border-rose-700 opacity-80'
                        : 'bg-slate-100 text-slate-400 border-slate-300 opacity-50'
                      : `bg-white ${field.color} hover:bg-amber-50 hover:scale-105 border-slate-200 active:scale-95`
                  }`}
                >
                  <span className="text-2xl sm:text-3xl">{field.icon}</span>
                  <span className="font-heading">{field.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback Section */}
        {hasAnswered && (
          <div
            className={`rounded-3xl p-5 sm:p-6 text-left border-2 animate-in zoom-in-95 duration-200 shadow-md ${
              selectedField === currentItem.field
                ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                : 'bg-rose-50 border-rose-300 text-rose-950'
            }`}
          >
            <div className="flex items-start gap-3.5">
              {selectedField === currentItem.field ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
              )}
              <div className="grow space-y-1.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-black text-lg sm:text-xl font-heading">
                    {selectedField === currentItem.field
                      ? `Mükemmel Teşhis! (${currentItem.field}) 🎉`
                      : `Doğru Alan: ${currentItem.field} 🤔`}
                  </h4>
                  <span className="text-xs font-black px-3 py-1 rounded-full bg-white border border-slate-200 shadow-xs">
                    {selectedField === currentItem.field ? '+15 Puan Kazandınız!' : '0 Puan'}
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
                id="round3-next-btn"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm border-b-4 border-orange-700 shadow-lg transition-all active:scale-95"
              >
                <span>Sonraki Terim</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
