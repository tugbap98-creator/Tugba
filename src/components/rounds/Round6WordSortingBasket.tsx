import React, { useState } from 'react';
import { SortableWordItem, Team, MeaningType } from '../../types';
import { ROUND_6_DATA } from '../../data/competitionData';
import { soundManager } from '../../utils/audio';
import { Layers, CheckCircle2, RotateCcw, Award } from 'lucide-react';

interface Round6Props {
  activeTeam: Team;
  onAwardPoints: (points: number) => void;
  onNextTurn: () => void;
}

export const Round6WordSortingBasket: React.FC<Round6Props> = ({
  activeTeam,
  onAwardPoints,
}) => {
  // Items placed in baskets: Record<itemId, MeaningType>
  const [placedItems, setPlacedItems] = useState<{ [id: number]: MeaningType }>({});
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);
  const [isEvaluated, setIsEvaluated] = useState(false);

  // Unplaced items
  const unplacedList = ROUND_6_DATA.filter((item) => !placedItems[item.id]);

  const handleSelectCard = (id: number) => {
    if (isEvaluated) return;
    soundManager.playClick();
    setSelectedCardId(id === selectedCardId ? null : id);
  };

  const handleDropIntoBasket = (targetCategory: MeaningType) => {
    if (isEvaluated || selectedCardId === null) return;
    soundManager.playClick();

    setPlacedItems((prev) => ({
      ...prev,
      [selectedCardId]: targetCategory,
    }));
    setSelectedCardId(null);
  };

  const handleRemoveFromBasket = (id: number) => {
    if (isEvaluated) return;
    soundManager.playClick();
    setPlacedItems((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleCheckAll = () => {
    setIsEvaluated(true);
    let correctCount = 0;

    ROUND_6_DATA.forEach((item) => {
      if (placedItems[item.id] === item.correctCategory) {
        correctCount += 1;
      }
    });

    if (correctCount === ROUND_6_DATA.length) {
      soundManager.playCorrect();
      onAwardPoints(45); // 9 x 5 = 45 points
    } else if (correctCount > 0) {
      soundManager.playCorrect();
      onAwardPoints(correctCount * 5);
    } else {
      soundManager.playWrong();
    }
  };

  const handleReset = () => {
    setPlacedItems({});
    setSelectedCardId(null);
    setIsEvaluated(false);
  };

  // Get items inside each basket
  const getBasketItems = (cat: MeaningType) => {
    return ROUND_6_DATA.filter((item) => placedItems[item.id] === cat);
  };

  const allPlaced = Object.keys(placedItems).length === ROUND_6_DATA.length;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-white/20 text-xs font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              6. Sayfa / Kelime Sepeti
            </span>
            <span className="bg-amber-300 text-slate-950 text-xs font-black px-2 py-0.5 rounded-full">
              Her Doğru +5 Puan (Toplam +45)
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-heading flex items-center gap-2">
            <Layers className="w-6 h-6 text-amber-300" />
            Kelime Sepeti: Kartları Doğru Sepete Yerleştir!
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 font-medium mt-0.5">
            Aşağıdaki kelime kartına dokunun, ardından ait olduğu renkli sepete dokunarak yerleştirin.
          </p>
        </div>

        {/* Team */}
        <div className="bg-white/20 backdrop-blur px-4 py-2 rounded-2xl flex items-center gap-2 border border-white/25">
          <span className="text-xs font-bold text-teal-100">Yarışmacı:</span>
          <span className="text-sm font-black font-heading">
            {activeTeam.avatar} {activeTeam.name}
          </span>
        </div>
      </div>

      {/* Unplaced Cards Deck in Vibrant Palette Style */}
      <div className="bg-white rounded-[2.5rem] p-6 sm:p-7 border-4 sm:border-8 border-yellow-100 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="bg-yellow-400 text-yellow-900 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
              📦 Kelime Kartları
            </span>
            <span className="text-xs font-bold text-slate-500">
              ({unplacedList.length} Kalan)
            </span>
          </div>
          <span className="text-xs font-black text-amber-900 bg-amber-100 px-3.5 py-1 rounded-full border border-amber-200">
            {selectedCardId
              ? '👉 Şimdi bir sepete tıklayarak yerleştirin!'
              : 'Seçmek için karta tıklayın'}
          </span>
        </div>

        {unplacedList.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {unplacedList.map((item) => {
              const isSelected = selectedCardId === item.id;
              return (
                <button
                  key={item.id}
                  disabled={isEvaluated}
                  onClick={() => handleSelectCard(item.id)}
                  className={`p-3.5 rounded-2xl border-b-4 text-center transition-all flex flex-col items-center justify-center gap-1 shadow-xs active:translate-y-0.5 ${
                    isSelected
                      ? 'bg-yellow-300 border-yellow-600 ring-4 ring-yellow-200 scale-105 shadow-md'
                      : 'bg-amber-50/60 border-slate-200 hover:border-amber-400 hover:bg-white active:scale-95'
                  }`}
                >
                  <span className="text-sm font-black text-slate-900 font-heading">
                    {item.text}
                  </span>
                  <span className="text-[10px] text-slate-600 line-clamp-1 italic font-medium">
                    {item.sentence}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="p-4 bg-emerald-50 rounded-2xl border-2 border-emerald-200 text-center text-emerald-900 text-sm font-black shadow-xs">
            🎉 Harika! Tüm kartlar sepetlere yerleştirildi. Aşağıdan &quot;Sepetleri Kontrol Et&quot; butonuna basınız.
          </div>
        )}
      </div>

      {/* 3 Interactive Baskets in Vibrant Style */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* GERÇEK SEPETİ */}
        <div
          onClick={() => handleDropIntoBasket('gercek')}
          className={`rounded-[2.5rem] p-5 sm:p-6 border-4 transition-all flex flex-col justify-between min-h-[240px] shadow-md ${
            selectedCardId
              ? 'bg-emerald-50 border-green-500 cursor-pointer ring-4 ring-green-200 hover:scale-[1.02]'
              : 'bg-emerald-50/60 border-green-300'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b-2 border-green-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🌱</span>
                <h4 className="text-base font-black text-emerald-950 font-heading">
                  Gerçek Anlam Sepeti
                </h4>
              </div>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-green-500 text-white shadow-xs">
                {getBasketItems('gercek').length} Kart
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {getBasketItems('gercek').map((item) => {
                const isCorrect = item.correctCategory === 'gercek';
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFromBasket(item.id);
                    }}
                    className={`p-2.5 rounded-2xl text-xs font-black border-2 flex items-center justify-between transition-all cursor-pointer shadow-xs ${
                      isEvaluated
                        ? isCorrect
                          ? 'bg-green-500 border-green-600 text-white'
                          : 'bg-rose-500 border-rose-600 text-white line-through'
                        : 'bg-white border-green-200 text-slate-800 hover:bg-rose-50 hover:text-rose-700'
                    }`}
                    title="Geri almak için tıklayın"
                  >
                    <span>{item.text}</span>
                    {isEvaluated && (
                      <span>{isCorrect ? '✅' : '❌'}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] font-black text-emerald-800 text-center pt-3 mt-auto uppercase tracking-wider">
            {selectedCardId ? '➕ Buraya Bırakmak İçin Dokun' : 'Akla gelen ilk anlamlar'}
          </div>
        </div>

        {/* MECAZ SEPETİ */}
        <div
          onClick={() => handleDropIntoBasket('mecaz')}
          className={`rounded-[2.5rem] p-5 sm:p-6 border-4 transition-all flex flex-col justify-between min-h-[240px] shadow-md ${
            selectedCardId
              ? 'bg-purple-50 border-purple-500 cursor-pointer ring-4 ring-purple-200 hover:scale-[1.02]'
              : 'bg-purple-50/60 border-purple-300'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b-2 border-purple-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">✨</span>
                <h4 className="text-base font-black text-purple-950 font-heading">
                  Mecaz Anlam Sepeti
                </h4>
              </div>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-purple-600 text-white shadow-xs">
                {getBasketItems('mecaz').length} Kart
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {getBasketItems('mecaz').map((item) => {
                const isCorrect = item.correctCategory === 'mecaz';
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFromBasket(item.id);
                    }}
                    className={`p-2.5 rounded-2xl text-xs font-black border-2 flex items-center justify-between transition-all cursor-pointer shadow-xs ${
                      isEvaluated
                        ? isCorrect
                          ? 'bg-purple-600 border-purple-700 text-white'
                          : 'bg-rose-500 border-rose-600 text-white line-through'
                        : 'bg-white border-purple-200 text-slate-800 hover:bg-rose-50 hover:text-rose-700'
                    }`}
                    title="Geri almak için tıklayın"
                  >
                    <span>{item.text}</span>
                    {isEvaluated && (
                      <span>{isCorrect ? '✅' : '❌'}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] font-black text-purple-800 text-center pt-3 mt-auto uppercase tracking-wider">
            {selectedCardId ? '➕ Buraya Bırakmak İçin Dokun' : 'Soyut & benzetmeli anlamlar'}
          </div>
        </div>

        {/* TERİM SEPETİ */}
        <div
          onClick={() => handleDropIntoBasket('terim')}
          className={`rounded-[2.5rem] p-5 sm:p-6 border-4 transition-all flex flex-col justify-between min-h-[240px] shadow-md ${
            selectedCardId
              ? 'bg-cyan-50 border-cyan-500 cursor-pointer ring-4 ring-cyan-200 hover:scale-[1.02]'
              : 'bg-cyan-50/60 border-cyan-300'
          }`}
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b-2 border-cyan-200 pb-2">
              <div className="flex items-center gap-2">
                <span className="text-3xl">🔬</span>
                <h4 className="text-base font-black text-cyan-950 font-heading">
                  Terim Anlam Sepeti
                </h4>
              </div>
              <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-cyan-600 text-white shadow-xs">
                {getBasketItems('terim').length} Kart
              </span>
            </div>

            <div className="space-y-2 pt-1">
              {getBasketItems('terim').map((item) => {
                const isCorrect = item.correctCategory === 'terim';
                return (
                  <div
                    key={item.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveFromBasket(item.id);
                    }}
                    className={`p-2.5 rounded-2xl text-xs font-black border-2 flex items-center justify-between transition-all cursor-pointer shadow-xs ${
                      isEvaluated
                        ? isCorrect
                          ? 'bg-cyan-600 border-cyan-700 text-white'
                          : 'bg-rose-500 border-rose-600 text-white line-through'
                        : 'bg-white border-cyan-200 text-slate-800 hover:bg-rose-50 hover:text-rose-700'
                    }`}
                    title="Geri almak için tıklayın"
                  >
                    <span>{item.text}</span>
                    {isEvaluated && (
                      <span>{isCorrect ? '✅' : '❌'}</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-[11px] font-black text-cyan-800 text-center pt-3 mt-auto uppercase tracking-wider">
            {selectedCardId ? '➕ Buraya Bırakmak İçin Dokun' : 'Bilim / Sanat / Spor / Ders'}
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="bg-white rounded-[2rem] p-5 border-4 border-yellow-100 shadow-md flex flex-col sm:flex-row items-center justify-between gap-3">
        <button
          onClick={handleReset}
          className="flex items-center gap-1.5 text-xs font-black text-slate-600 hover:text-slate-900 px-4 py-2 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Sepetleri Boşalt ve Sıfırla</span>
        </button>

        {!isEvaluated ? (
          <button
            id="round6-evaluate-btn"
            disabled={!allPlaced}
            onClick={handleCheckAll}
            className={`px-7 py-3 rounded-2xl font-black text-sm flex items-center gap-2 border-b-4 shadow-md transition-all active:scale-95 ${
              allPlaced
                ? 'bg-orange-500 hover:bg-orange-600 text-white border-orange-700'
                : 'bg-slate-200 text-slate-400 border-slate-300 cursor-not-allowed'
            }`}
          >
            <Award className="w-5 h-5" />
            <span>Sepetleri Kontrol Et & Puanları Hesapla</span>
          </button>
        ) : (
          <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-950 bg-emerald-50 px-5 py-2.5 rounded-2xl border-2 border-emerald-300">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            <span>Sepet değerlendirmesi tamamlandı! Puanlar takıma eklendi 🎉</span>
          </div>
        )}
      </div>
    </div>
  );
};
