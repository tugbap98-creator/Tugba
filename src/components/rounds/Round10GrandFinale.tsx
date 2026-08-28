import React, { useState, useEffect } from 'react';
import { FinalMysteryCard, Team, MeaningType } from '../../types';
import { ROUND_10_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import confetti from 'canvas-confetti';
import { Trophy, Sparkles, CheckCircle2, XCircle, Gift, Crown, RotateCcw, Printer } from 'lucide-react';

interface Round10Props {
  teams: Team[];
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
  onOpenPrint: () => void;
  onRestartAll: () => void;
}

export const Round10GrandFinale: React.FC<Round10Props> = ({
  teams,
  activeTeam,
  onAwardPoints,
  onOpenPrint,
  onRestartAll,
}) => {
  // Mystery chests unlocked state: Record<cardId, { isOpened: boolean; chosenMeaning?: MeaningType; isCorrect?: boolean }>
  const [chests, setChests] = useState<{
    [id: number]: { isOpened: boolean; chosenMeaning?: MeaningType; isCorrect?: boolean };
  }>({});

  const [activeChestId, setActiveChestId] = useState<number | null>(null);
  const [showPodium, setShowPodium] = useState(false);

  // Sort teams for podium
  const sortedTeams = [...teams].sort((a, b) => b.score - a.score);
  const champion = sortedTeams[0];

  const triggerConfettiCelebration = () => {
    soundManager.playVictory();

    const duration = 3.5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#f59e0b', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6'],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#f59e0b', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  useEffect(() => {
    if (showPodium) {
      triggerConfettiCelebration();
    }
  }, [showPodium]);

  const handleOpenChest = (id: number) => {
    soundManager.playClick();
    setActiveChestId(id);
  };

  const handleAnswerChest = (card: FinalMysteryCard, meaning: MeaningType) => {
    const isCorrect = meaning === card.meaning;
    if (isCorrect) {
      soundManager.playCorrect();
      onAwardPoints(card.points);
    } else {
      soundManager.playWrong();
    }

    setChests((prev) => ({
      ...prev,
      [card.id]: {
        isOpened: true,
        chosenMeaning: meaning,
        isCorrect,
      },
    }));
  };

  const allChestsOpened = ROUND_10_DATA.every((c) => chests[c.id]?.isOpened);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 rounded-3xl p-5 sm:p-7 text-slate-950 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4 border-2 border-amber-300">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-slate-950 text-amber-300 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-xs">
              <Crown className="w-3.5 h-3.5 fill-current" /> 10. Sayfa / BÜYÜK FİNAL
            </span>
            <span className="bg-white/40 text-slate-900 text-xs font-black px-2 py-0.5 rounded-full">
              Kupa ve Madalya Aşaması
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-heading flex items-center gap-2 tracking-tight">
            <Trophy className="w-8 h-8 text-amber-800" />
            Büyük Final: Gizemli Sandıklar & Şampiyonluk Kürsüsü!
          </h2>
          <p className="text-xs sm:text-sm text-amber-950/90 font-bold mt-0.5">
            Final gizemlerini çözün ve yarışmanın şampiyon takımını kutlayın!
          </p>
        </div>

        {/* Podium Switch Button */}
        <button
          id="toggle-podium-btn"
          onClick={() => {
            setShowPodium(!showPodium);
            if (!showPodium) {
              triggerConfettiCelebration();
            }
          }}
          className="px-5 py-3 rounded-2xl bg-slate-950 hover:bg-slate-900 text-amber-300 font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <Trophy className="w-4 h-4 text-amber-400" />
          <span>{showPodium ? 'Sandıklara Geri Dön' : '🏆 Şampiyonluk Kürsüsünü Aç'}</span>
        </button>
      </div>

      {!showPodium ? (
        /* PART 1: 4 Mystery Chests */
        <div className="space-y-6">
          <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 relative overflow-hidden">
            {/* Background watermark */}
            <div className="absolute top-2 right-6 text-8xl sm:text-9xl font-black opacity-10 text-amber-500 pointer-events-none select-none font-heading">
              🎁
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b-2 border-yellow-200/80 pb-4">
              <div className="flex items-center gap-2">
                <span className="bg-yellow-400 text-yellow-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1.5">
                  <Gift className="w-4 h-4" /> Final Gizemli Sandıkları
                </span>
                <span className="text-xs font-bold text-slate-500">
                  (4 Sandık)
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-500">Sıradaki Takım:</span>
                <span className={`px-2.5 py-0.5 rounded-full text-white text-xs font-black ${activeTeam.bgGradient}`}>
                  {activeTeam.avatar} {activeTeam.name}
                </span>
              </div>
            </div>

            {/* Chests 4-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {ROUND_10_DATA.map((card) => {
                const chestState = chests[card.id];
                const isOpen = chestState?.isOpened;
                const isSelected = activeChestId === card.id;

                return (
                  <div
                    key={card.id}
                    onClick={() => handleOpenChest(card.id)}
                    className={`p-5 rounded-3xl border-b-6 transition-all cursor-pointer flex flex-col items-center text-center justify-between min-h-[200px] shadow-sm relative active:translate-y-1 ${
                      isOpen
                        ? chestState.isCorrect
                          ? 'bg-emerald-50 border-green-600 ring-4 ring-green-200'
                          : 'bg-rose-50 border-rose-600'
                        : isSelected
                        ? 'bg-yellow-300 border-yellow-600 ring-4 ring-yellow-200 scale-105 shadow-md'
                        : 'bg-amber-50/60 border-slate-200 hover:border-amber-400 hover:bg-white hover:scale-105'
                    }`}
                  >
                    <span className="text-5xl sm:text-6xl animate-float">
                      {isOpen ? (chestState.isCorrect ? '💎' : '💨') : '🎁'}
                    </span>

                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-slate-900 font-heading">
                        {card.title}
                      </h4>
                      <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-white border border-slate-200 inline-block text-amber-900 shadow-2xs">
                        +{card.points} Puan
                      </span>
                    </div>

                    <span className="text-xs font-black text-slate-600">
                      {isOpen
                        ? chestState.isCorrect
                          ? '✅ Açıldı (+Puan)'
                          : '❌ Hatalı Açıldı'
                        : 'Dokun & Kilidi Çöz'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Mystery Card Question Box */}
          {activeChestId !== null && (
            <div className="bg-white rounded-[2.5rem] p-6 sm:p-9 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-6 animate-in zoom-in-95 duration-200">
              {(() => {
                const activeCard = ROUND_10_DATA.find((c) => c.id === activeChestId)!;
                const chestState = chests[activeCard.id];
                const isAnswered = chestState?.isOpened;

                return (
                  <div className="space-y-6 text-center">
                    <div className="bg-amber-50/80 border-4 border-amber-200 rounded-3xl p-6 sm:p-8 space-y-2 shadow-inner">
                      <span className="text-xs font-black uppercase text-amber-950 bg-yellow-300 px-3.5 py-1 rounded-full inline-block shadow-xs">
                        {activeCard.title}
                      </span>
                      <p className="text-xl sm:text-3xl font-black text-slate-900 font-heading pt-2">
                        &ldquo;{activeCard.sentence}&rdquo;
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-slate-600 italic">
                        {activeCard.clue}
                      </p>
                    </div>

                    {/* 3 Choices */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-1">
                      {(['gercek', 'mecaz', 'terim'] as MeaningType[]).map((meaning) => {
                        const isCorrectMeaning = activeCard.meaning === meaning;
                        const label =
                          meaning === 'gercek'
                            ? '🌱 Gerçek Anlam'
                            : meaning === 'mecaz'
                            ? '✨ Mecaz Anlam'
                            : '🔬 Terim Anlam';

                        return (
                          <button
                            key={meaning}
                            disabled={isAnswered}
                            onClick={() => handleAnswerChest(activeCard, meaning)}
                            className={`p-4 sm:p-5 rounded-3xl border-b-4 font-black text-sm sm:text-base transition-all flex flex-col items-center gap-1.5 shadow-sm active:translate-y-0.5 ${
                              isAnswered
                                ? isCorrectMeaning
                                  ? 'bg-green-500 text-white border-green-700 ring-4 ring-green-300 scale-105'
                                  : chestState?.chosenMeaning === meaning
                                  ? 'bg-rose-500 text-white border-rose-700'
                                  : 'bg-slate-100 text-slate-400 border-slate-300 opacity-50'
                                : 'bg-white border-slate-200 text-slate-800 hover:border-amber-400 hover:bg-amber-50 active:scale-95'
                            }`}
                          >
                            <span className="font-heading font-black">{label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {isAnswered && (
                      <div
                        className={`rounded-3xl p-5 sm:p-6 text-left border-2 animate-in zoom-in-95 duration-200 shadow-md ${
                          chestState.isCorrect
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                            : 'bg-rose-50 border-rose-300 text-rose-950'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          {chestState.isCorrect ? (
                            <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0 mt-0.5" />
                          ) : (
                            <XCircle className="w-8 h-8 text-rose-600 shrink-0 mt-0.5" />
                          )}
                          <div className="space-y-1 grow">
                            <h5 className="font-black text-base sm:text-lg font-heading">
                              {chestState.isCorrect ? 'Sandık Açıldı! Tebrikler 🎉' : 'Sandık Kilitli Kaldı! 🤔'}
                            </h5>
                            <p className="text-xs sm:text-sm font-semibold leading-relaxed text-slate-800">
                              <strong>Açıklama:</strong> {activeCard.explanation}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>
          )}

          {/* Prompt to View Podium */}
          {allChestsOpened && (
            <div className="p-7 bg-orange-500 rounded-[2.5rem] text-white text-center space-y-4 shadow-xl border-4 border-orange-600">
              <Sparkles className="w-10 h-10 text-yellow-300 mx-auto animate-bounce" />
              <h3 className="text-2xl sm:text-3xl font-black font-heading">
                Tüm Sandıklar Açıldı! Yarışma Tamamlandı!
              </h3>
              <p className="text-xs sm:text-sm font-bold text-amber-100 max-w-md mx-auto">
                Kupa töreni ve podyum kutlaması için aşağıdaki butona tıklayın!
              </p>
              <button
                onClick={() => {
                  setShowPodium(true);
                  triggerConfettiCelebration();
                }}
                className="px-8 py-3.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-amber-950 font-black text-base shadow-lg border-b-4 border-yellow-600 hover:scale-105 active:scale-95 transition-all"
              >
                🏆 Şampiyonluk Kürsüsünü Aç
              </button>
            </div>
          )}
        </div>
      ) : (
        /* PART 2: GRAND CHAMPION PODIUM */
        <div className="bg-white rounded-[2.5rem] p-6 sm:p-10 border-4 sm:border-8 border-yellow-100 shadow-2xl space-y-8 text-center animate-in zoom-in-95 duration-300">
          {/* Winner Title */}
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-300 text-amber-950 border border-yellow-400 text-xs font-black uppercase tracking-wider shadow-xs">
              <Crown className="w-4 h-4 text-amber-900 fill-amber-900" />
              Kelime Avcıları Şampiyonu
            </div>
            <h3 className="text-3xl sm:text-5xl font-black text-slate-900 font-heading tracking-tight">
              Tebrikler {champion.avatar} {champion.name}! 🎉
            </h3>
            <p className="text-sm sm:text-base font-bold text-slate-600 max-w-xl mx-auto">
              Gerçek, mecaz ve terim anlam bilgisini mükemmel şekilde kavrayarak takım arkadaşlarınızla zirveye ulaştınız!
            </p>
          </div>

          {/* 3-Step Visual Podium */}
          <div className="flex items-end justify-center gap-3 sm:gap-6 pt-6 pb-2 max-w-2xl mx-auto">
            {/* 2nd Place */}
            {sortedTeams[1] && (
              <div className="flex flex-col items-center flex-1 space-y-2">
                <span className="text-3xl sm:text-4xl">{sortedTeams[1].avatar}</span>
                <span className="text-xs sm:text-sm font-black text-slate-800 line-clamp-1 font-heading">
                  {sortedTeams[1].name}
                </span>
                <div className="w-full bg-slate-200 border-b-6 border-slate-400 rounded-t-3xl p-4 sm:p-5 flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px] shadow-md">
                  <span className="text-2xl sm:text-3xl font-black text-slate-700">🥈 2.</span>
                  <span className="text-base sm:text-xl font-black text-slate-900 mt-1 font-heading">
                    {sortedTeams[1].score} Puan
                  </span>
                </div>
              </div>
            )}

            {/* 1st Place (Champion) */}
            {champion && (
              <div className="flex flex-col items-center flex-1 space-y-2 relative -top-4">
                <Crown className="w-8 h-8 text-amber-500 fill-amber-500 animate-bounce" />
                <span className="text-4xl sm:text-5xl">{champion.avatar}</span>
                <span className="text-xs sm:text-base font-black text-amber-950 line-clamp-1 font-heading">
                  {champion.name}
                </span>
                <div className="w-full bg-yellow-300 border-b-6 border-yellow-500 rounded-t-3xl p-5 sm:p-6 flex flex-col items-center justify-center min-h-[180px] sm:min-h-[210px] shadow-xl ring-4 ring-yellow-200">
                  <span className="text-3xl sm:text-4xl font-black text-amber-950">🥇 1.</span>
                  <span className="text-xl sm:text-2xl font-black text-slate-950 mt-1 font-heading">
                    {champion.score} Puan
                  </span>
                  <span className="text-[10px] font-black uppercase text-amber-900 bg-amber-100 px-2.5 py-0.5 rounded-full mt-1 border border-amber-300">
                    Şampiyon
                  </span>
                </div>
              </div>
            )}

            {/* 3rd Place */}
            {sortedTeams[2] && (
              <div className="flex flex-col items-center flex-1 space-y-2">
                <span className="text-3xl sm:text-4xl">{sortedTeams[2].avatar}</span>
                <span className="text-xs sm:text-sm font-black text-slate-800 line-clamp-1 font-heading">
                  {sortedTeams[2].name}
                </span>
                <div className="w-full bg-amber-100 border-b-6 border-amber-300 rounded-t-3xl p-4 sm:p-5 flex flex-col items-center justify-center min-h-[110px] sm:min-h-[130px] shadow-md">
                  <span className="text-2xl sm:text-3xl font-black text-amber-900">🥉 3.</span>
                  <span className="text-base sm:text-xl font-black text-slate-900 mt-1 font-heading">
                    {sortedTeams[2].score} Puan
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 4th Team if exists */}
          {sortedTeams[3] && (
            <div className="max-w-md mx-auto p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between text-xs font-bold text-slate-700">
              <div className="flex items-center gap-2">
                <span className="font-black">4.</span>
                <span>{sortedTeams[3].avatar}</span>
                <span className="font-black text-slate-900">{sortedTeams[3].name}</span>
              </div>
              <span className="font-black text-amber-950">{sortedTeams[3].score} Puan</span>
            </div>
          )}

          {/* Final Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-slate-100">
            <button
              onClick={triggerConfettiCelebration}
              className="px-5 py-2.5 rounded-2xl bg-yellow-400 hover:bg-yellow-300 text-amber-950 font-black text-xs sm:text-sm flex items-center gap-2 border-b-4 border-yellow-600 shadow-md transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-4 h-4" />
              <span>Tekrar Konfeti Yağdır 🎊</span>
            </button>

            <button
              onClick={onOpenPrint}
              className="px-5 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-xs sm:text-sm flex items-center gap-2 border-b-4 border-orange-700 shadow-md transition-all hover:scale-105 active:scale-95"
            >
              <Printer className="w-4 h-4" />
              <span>Çalışma Kağıdını / Karneleri Yazdır</span>
            </button>

            <button
              onClick={() => {
                if (window.confirm('Yarışmayı yeniden başlatmak istediğinize emin misiniz?')) {
                  onRestartAll();
                }
              }}
              className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-rose-50 hover:text-rose-700 text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-2 border border-slate-200 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Yeni Yarışma Başlat</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
