import React, { useState } from 'react';
import { DetectiveWordGroup, Team, MeaningType } from '../../types';
import { ROUND_2_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { Search, CheckCircle2, XCircle, ArrowRight, RotateCcw, Award } from 'lucide-react';

interface Round2Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round2MeaningDetective: React.FC<Round2Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [groupIndex, setGroupIndex] = useState(0);
  const currentGroup: DetectiveWordGroup = ROUND_2_DATA[groupIndex];

  // User selections for each of the 3 sentences: Record<sentenceIndex, MeaningType>
  const [userChoices, setUserChoices] = useState<{ [key: number]: MeaningType }>({});
  const [isChecked, setIsChecked] = useState(false);

  const handleChoose = (sentenceIdx: number, meaning: MeaningType) => {
    if (isChecked) return;
    soundManager.playClick();
    setUserChoices((prev) => ({
      ...prev,
      [sentenceIdx]: meaning,
    }));
  };

  const handleCheckAnswers = () => {
    if (Object.keys(userChoices).length < currentGroup.sentences.length) {
      alert('Lütfen tüm cümleler için bir anlam türü seçiniz!');
      return;
    }

    setIsChecked(true);

    // Calculate score
    let correctCount = 0;
    currentGroup.sentences.forEach((s, idx) => {
      if (userChoices[idx] === s.meaning) {
        correctCount += 1;
      }
    });

    if (correctCount === currentGroup.sentences.length) {
      soundManager.playCorrect();
      onAwardPoints(30); // 3 out of 3 = 30 points
    } else if (correctCount > 0) {
      soundManager.playCorrect();
      onAwardPoints(correctCount * 10);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    setUserChoices({});
    setIsChecked(false);
    if (groupIndex < ROUND_2_DATA.length - 1) {
      setGroupIndex(groupIndex + 1);
    } else {
      setGroupIndex(0);
    }
    onNextTurn();
  };

  const handleReset = () => {
    setUserChoices({});
    setIsChecked(false);
  };

  const allSelected = Object.keys(userChoices).length === currentGroup.sentences.length;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Round Header Banner */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              2. Sayfa / Anlam Dedektifi
            </span>
            <span className="bg-amber-300 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              Maksimum +30 Puan
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <Search className="w-6 h-6 text-amber-300" />
            Anlam Dedektifi: Aynı Kelime, Farklı Anlamlar!
          </h2>
          <p className="text-xs sm:text-sm text-blue-100 font-medium mt-0.5">
            Aynı sözcüğün farklı cümlelerde hangi anlam türünde kullanıldığını tespit edin.
          </p>
        </div>

        {/* Group Step Counter */}
        <div className="bg-white/15 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/20">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">Kelime Grubu:</span>
          <span className="text-lg font-black font-heading">
            {groupIndex + 1} / {ROUND_2_DATA.length}
          </span>
        </div>
      </div>

      {/* Target Word Badge in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-8 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 relative overflow-hidden">
        {/* Playful background watermark */}
        <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-blue-500 pointer-events-none select-none font-heading">
          🔍
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b-2 border-yellow-200/80 pb-4">
          <div className="flex items-center gap-3">
            <span className="text-xs font-black text-slate-500 uppercase tracking-wider">
              İncelenen Kelime:
            </span>
            <span className="text-xl sm:text-2xl font-black px-5 py-1.5 rounded-2xl bg-yellow-300 text-amber-950 border-2 border-yellow-400 font-heading shadow-xs">
              🔍 {currentGroup.word}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">Yarışan Takım:</span>
            <span className={`px-3 py-1 rounded-full text-white text-xs font-black ${activeTeam.bgGradient}`}>
              {activeTeam.avatar} {activeTeam.name}
            </span>
          </div>
        </div>

        {/* 3 Sentences Cards */}
        <div className="space-y-4">
          {currentGroup.sentences.map((item, idx) => {
            const chosen = userChoices[idx];
            const isCorrect = chosen === item.meaning;

            return (
              <div
                key={idx}
                className={`p-4 sm:p-5 rounded-3xl border-2 transition-all space-y-3 shadow-xs ${
                  isChecked
                    ? isCorrect
                      ? 'bg-emerald-50/90 border-emerald-300'
                      : 'bg-rose-50/90 border-rose-300'
                    : chosen
                    ? 'bg-amber-50/60 border-amber-300'
                    : 'bg-slate-50/80 border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-xl bg-orange-400 text-white font-black flex items-center justify-center text-sm shrink-0 mt-0.5 shadow-xs">
                      {idx + 1}
                    </span>
                    <p className="text-base sm:text-lg font-bold text-slate-800 leading-snug">
                      {item.text}
                    </p>
                  </div>

                  {isChecked && (
                    <div className="shrink-0">
                      {isCorrect ? (
                        <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                      ) : (
                        <XCircle className="w-7 h-7 text-rose-600" />
                      )}
                    </div>
                  )}
                </div>

                {/* Option Buttons for this Sentence */}
                <div className="flex flex-wrap items-center gap-2 pl-0 sm:pl-11">
                  <button
                    disabled={isChecked}
                    onClick={() => handleChoose(idx, 'gercek')}
                    className={`px-4 py-2 rounded-2xl text-xs font-black border-b-4 transition-all flex items-center gap-1.5 active:translate-y-0.5 ${
                      chosen === 'gercek'
                        ? 'bg-green-500 text-white border-green-700 shadow-sm scale-105'
                        : 'bg-white text-green-800 border-green-200 hover:bg-green-50'
                    }`}
                  >
                    <span>🌱</span>
                    <span>Gerçek Anlam</span>
                  </button>

                  <button
                    disabled={isChecked}
                    onClick={() => handleChoose(idx, 'mecaz')}
                    className={`px-4 py-2 rounded-2xl text-xs font-black border-b-4 transition-all flex items-center gap-1.5 active:translate-y-0.5 ${
                      chosen === 'mecaz'
                        ? 'bg-purple-600 text-white border-purple-800 shadow-sm scale-105'
                        : 'bg-white text-purple-800 border-purple-200 hover:bg-purple-50'
                    }`}
                  >
                    <span>✨</span>
                    <span>Mecaz Anlam</span>
                  </button>

                  <button
                    disabled={isChecked}
                    onClick={() => handleChoose(idx, 'terim')}
                    className={`px-4 py-2 rounded-2xl text-xs font-black border-b-4 transition-all flex items-center gap-1.5 active:translate-y-0.5 ${
                      chosen === 'terim'
                        ? 'bg-cyan-600 text-white border-cyan-800 shadow-sm scale-105'
                        : 'bg-white text-cyan-800 border-cyan-200 hover:bg-cyan-50'
                    }`}
                  >
                    <span>🔬</span>
                    <span>Terim Anlam</span>
                  </button>
                </div>

                {/* Pedagogical Explanation when checked */}
                {isChecked && (
                  <div className="text-xs font-semibold text-slate-800 bg-white p-3.5 rounded-2xl border border-slate-200 mt-2">
                    <strong>Açıklama:</strong> {item.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
          {!isChecked ? (
            <button
              id="round2-check-btn"
              disabled={!allSelected}
              onClick={handleCheckAnswers}
              className={`w-full sm:w-auto px-7 py-3.5 rounded-2xl font-black text-sm transition-all flex items-center justify-center gap-2 border-b-4 ${
                allSelected
                  ? 'bg-orange-500 hover:bg-orange-600 text-white border-orange-700 shadow-lg active:scale-95'
                  : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
              }`}
            >
              <Award className="w-5 h-5" />
              <span>Cevapları Kontrol Et & Puanı Al</span>
            </button>
          ) : (
            <div className="flex items-center justify-between w-full">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs font-black text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl hover:bg-slate-100 transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Tekrar Çöz</span>
              </button>

              <button
                id="round2-next-btn"
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm border-b-4 border-orange-700 shadow-lg transition-all active:scale-95"
              >
                <span>Sonraki Kelime Grubu</span>
                <ArrowRight className="w-4 h-4 stroke-[3]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
