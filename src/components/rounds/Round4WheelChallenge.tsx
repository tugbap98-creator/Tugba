import React, { useState, useEffect } from 'react';
import { WheelChallengeItem, Team, MeaningType } from '../../types';
import { ROUND_4_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { Play, RotateCw, CheckCircle2, XCircle, Timer, Sparkles, ArrowRight } from 'lucide-react';

interface Round4Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round4WheelChallenge: React.FC<Round4Props> = ({
  activeTeam,
  onAwardPoints,
  onNextTurn,
}) => {
  const [selectedWordIdx, setSelectedWordIdx] = useState<number | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);

  // Timer state
  const [timeLeft, setTimeLeft] = useState<number>(15);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  // Answer state
  const [selectedAnswer, setSelectedAnswer] = useState<MeaningType | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);

  // Timer interval effect
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isTimerRunning && timeLeft > 0 && !hasAnswered) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Time out
            setIsTimerRunning(false);
            setHasAnswered(true);
            soundManager.playWrong();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft, hasAnswered]);

  const spinWheel = () => {
    if (isSpinning || isTimerRunning) return;
    setIsSpinning(true);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setTimeLeft(15);

    // Play tick sounds periodically
    let tickCount = 0;
    const tickInterval = setInterval(() => {
      soundManager.playWheelTick();
      tickCount++;
      if (tickCount > 18) clearInterval(tickInterval);
    }, 120);

    const randomIndex = Math.floor(Math.random() * ROUND_4_DATA.length);
    const extraRounds = 4 + Math.floor(Math.random() * 3);
    const degreesPerItem = 360 / ROUND_4_DATA.length;
    const targetDeg = wheelRotation + extraRounds * 360 + randomIndex * degreesPerItem;

    setWheelRotation(targetDeg);

    setTimeout(() => {
      setIsSpinning(false);
      setSelectedWordIdx(randomIndex);
      setIsTimerRunning(true);
      soundManager.playCorrect();
    }, 2400);
  };

  const handleAnswer = (meaning: MeaningType) => {
    if (hasAnswered || selectedWordIdx === null) return;
    setSelectedAnswer(meaning);
    setHasAnswered(true);
    setIsTimerRunning(false);

    const currentItem = ROUND_4_DATA[selectedWordIdx];
    const isCorrect = meaning === currentItem.correctMeaning;

    if (isCorrect) {
      soundManager.playCorrect();
      // Bonus for answering fast
      const timeBonus = timeLeft > 8 ? 5 : 0;
      onAwardPoints(currentItem.bonusPoints + timeBonus);
    } else {
      soundManager.playWrong();
    }
  };

  const handleNext = () => {
    soundManager.playClick();
    setSelectedWordIdx(null);
    setSelectedAnswer(null);
    setHasAnswered(false);
    setTimeLeft(15);
    setIsTimerRunning(false);
    onNextTurn();
  };

  const currentItem = selectedWordIdx !== null ? ROUND_4_DATA[selectedWordIdx] : null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Round Header */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              4. Sayfa / Çarkıfelek & Zamanlı Mücadele
            </span>
            <span className="bg-yellow-300 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              Hızlı Cevap Bonusu!
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            Çarkıfelek: Çevir, Kelimeni Yakala & 15 Sn’de Cevapla!
          </h2>
          <p className="text-xs sm:text-sm text-pink-100 font-medium mt-0.5">
            Çarkı çevirin, gelen kelimenin cümledeki anlamını süre dolmadan doğru seçin.
          </p>
        </div>

        {/* Active Team Badge */}
        <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/25">
          <span className="text-xs font-bold text-yellow-200">Yarışmacı:</span>
          <span className="text-sm font-black font-heading">
            {activeTeam.avatar} {activeTeam.name}
          </span>
        </div>
      </div>

      {/* Main Wheel & Question Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: The Wheel (5 Cols) */}
        <div className="md:col-span-5 bg-white rounded-[2.5rem] p-6 sm:p-7 border-4 sm:border-8 border-yellow-100 shadow-xl flex flex-col items-center justify-center text-center space-y-5">
          <span className="bg-yellow-400 text-yellow-900 text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-xs">
            Kelime Çarkı
          </span>

          <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center my-2">
            {/* Pointer / Arrow */}
            <div className="absolute -top-3.5 z-20 w-0 h-0 border-l-[14px] border-l-transparent border-r-[14px] border-r-transparent border-t-[24px] border-t-rose-600 drop-shadow-md" />

            {/* Spinning Wheel */}
            <div
              style={{
                transform: `rotate(${wheelRotation}deg)`,
                transition: isSpinning ? 'transform 2.4s cubic-bezier(0.15, 0.9, 0.25, 1)' : 'none',
              }}
              className="w-full h-full rounded-full border-4 border-amber-400 shadow-xl overflow-hidden relative bg-gradient-to-tr from-amber-100 via-rose-50 to-indigo-100"
            >
              {ROUND_4_DATA.map((item, i) => {
                const angle = (360 / ROUND_4_DATA.length) * i;
                const colors = [
                  'bg-rose-500 text-white',
                  'bg-indigo-500 text-white',
                  'bg-emerald-500 text-white',
                  'bg-amber-500 text-slate-950',
                  'bg-sky-500 text-white',
                  'bg-purple-500 text-white',
                ];
                return (
                  <div
                    key={item.id}
                    style={{
                      transform: `rotate(${angle}deg)`,
                      transformOrigin: '50% 50%',
                    }}
                    className="absolute inset-0 flex justify-center pt-2.5"
                  >
                    <span
                      className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-md shadow-xs ${
                        colors[i % colors.length]
                      }`}
                    >
                      {item.word}
                    </span>
                  </div>
                );
              })}

              {/* Center Hub */}
              <div className="absolute inset-0 m-auto w-14 h-14 rounded-full bg-white border-4 border-amber-400 shadow-md flex items-center justify-center text-xl font-black">
                🎯
              </div>
            </div>
          </div>

          <button
            id="spin-wheel-btn"
            disabled={isSpinning || isTimerRunning}
            onClick={spinWheel}
            className={`w-full py-3.5 px-6 rounded-2xl font-black text-sm flex items-center justify-center gap-2 border-b-4 shadow-lg transition-all active:scale-95 ${
              isSpinning || isTimerRunning
                ? 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
                : 'bg-orange-500 hover:bg-orange-600 text-white border-orange-700'
            }`}
          >
            {isSpinning ? (
              <>
                <RotateCw className="w-5 h-5 animate-spin" />
                <span>Çark Dönüyor...</span>
              </>
            ) : (
              <>
                <Play className="w-5 h-5 fill-current" />
                <span>Çarkı Çevir!</span>
              </>
            )}
          </button>
        </div>

        {/* Right: Question & Timer Box (7 Cols) */}
        <div className="md:col-span-7 bg-white rounded-[2.5rem] p-6 sm:p-7 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-5">
          {currentItem ? (
            <div className="space-y-5">
              {/* Top Timer Bar */}
              <div className="flex items-center justify-between gap-3 bg-amber-50 p-3.5 rounded-2xl border-2 border-yellow-200">
                <div className="flex items-center gap-2.5">
                  <Timer
                    className={`w-7 h-7 ${
                      timeLeft <= 5 ? 'text-rose-600 animate-bounce' : 'text-orange-500'
                    }`}
                  />
                  <div>
                    <span className="text-xs font-black text-slate-500 block">Kalan Süre:</span>
                    <span
                      className={`text-2xl font-black font-heading ${
                        timeLeft <= 5 ? 'text-rose-600' : 'text-slate-800'
                      }`}
                    >
                      {timeLeft} Saniye
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-xs font-black text-slate-500 block">Kazanılacak Puan:</span>
                  <span className="text-xl font-black text-emerald-600 font-heading">
                    +{currentItem.bonusPoints} Puan
                  </span>
                </div>
              </div>

              {/* Word & Sentence */}
              <div className="bg-amber-50/80 border-4 border-amber-200 rounded-3xl p-5 text-center space-y-2 shadow-inner">
                <span className="text-xs font-black uppercase text-amber-900 bg-yellow-300 px-3.5 py-0.5 rounded-full inline-block border border-yellow-400">
                  Çarktan Gelen: {currentItem.word}
                </span>
                <p className="text-lg sm:text-xl font-extrabold text-slate-800 font-heading">
                  &ldquo;{currentItem.sentence}&rdquo;
                </p>
              </div>

              {/* Options */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-500 uppercase tracking-wider block">
                  Bu cümledeki anlam türünü seçiniz:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {currentItem.options.map((opt) => {
                    const isCorrect = opt.value === currentItem.correctMeaning;
                    return (
                      <button
                        key={opt.value}
                        disabled={hasAnswered}
                        onClick={() => handleAnswer(opt.value)}
                        className={`p-3.5 rounded-2xl border-b-4 font-black text-xs sm:text-sm transition-all flex flex-col items-center gap-1 shadow-xs active:translate-y-0.5 ${
                          hasAnswered
                            ? isCorrect
                              ? 'bg-green-500 text-white border-green-700 ring-4 ring-green-300'
                              : selectedAnswer === opt.value
                              ? 'bg-rose-500 text-white border-rose-700'
                              : 'bg-slate-100 text-slate-400 border-slate-300 opacity-50'
                            : 'bg-white hover:bg-amber-50 border-slate-200 hover:border-amber-400 active:scale-95'
                        }`}
                      >
                        <span className="text-2xl">
                          {opt.value === 'gercek' ? '🌱' : opt.value === 'mecaz' ? '✨' : '🔬'}
                        </span>
                        <span className="font-heading">{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Feedback */}
              {hasAnswered && (
                <div
                  className={`p-5 rounded-3xl border-2 text-sm space-y-2.5 animate-in fade-in shadow-md ${
                    selectedAnswer === currentItem.correctMeaning
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : 'bg-rose-50 border-rose-300 text-rose-950'
                  }`}
                >
                  <div className="flex items-center gap-2 font-black text-lg font-heading">
                    {selectedAnswer === currentItem.correctMeaning ? (
                      <>
                        <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                        <span>Süper Hızlı ve Doğru! 🎉</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-6 h-6 text-rose-600" />
                        <span>{timeLeft === 0 ? 'Süre Doldu! ⏰' : 'Yanlış Cevap! 🤔'}</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800">
                    <strong>Açıklama:</strong> {currentItem.explanation}
                  </p>

                  <div className="pt-2 flex justify-end">
                    <button
                      id="round4-next-btn"
                      onClick={handleNext}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm border-b-4 border-orange-700 shadow-md transition-all active:scale-95"
                    >
                      <span>Sıradaki Takıma Geç</span>
                      <ArrowRight className="w-4 h-4 stroke-[3]" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="min-h-[280px] flex flex-col items-center justify-center text-center p-6 space-y-3 bg-amber-50/60 rounded-3xl border-4 border-dashed border-amber-200">
              <span className="text-5xl animate-bounce">🎡</span>
              <h4 className="font-black text-slate-800 text-lg font-heading">
                Çarkı Çevirmeyi Bekliyor!
              </h4>
              <p className="text-xs font-semibold text-slate-600 max-w-xs">
                Soldaki butona basarak çarkı çevirin ve takımınız için soruyu başlatın.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
