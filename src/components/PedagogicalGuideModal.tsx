import React from 'react';
import { X, BookOpen, Sparkles, Check, Lightbulb } from 'lucide-react';
import { PEDAGOGICAL_GUIDE } from '../data/competitionData';

interface PedagogicalGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PedagogicalGuideModal: React.FC<PedagogicalGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-orange-500 text-white p-5 sm:p-6 flex items-center justify-between border-b-4 border-orange-600">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-amber-950 flex items-center justify-center text-xl shadow-xs font-black">
              📖
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-100">
                4. Sınıf Türkçe Pedagojik Konu Rehberi
              </span>
              <h2 className="text-xl sm:text-2xl font-black font-heading">
                Gerçek, Mecaz ve Terim Anlam
              </h2>
            </div>
          </div>
          <button
            id="close-guide-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 flex items-center justify-center transition-colors text-white shadow-xs"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Quick Summary Banner */}
          <div className="bg-amber-50/90 border-2 border-amber-200 rounded-3xl p-4 sm:p-5 text-amber-950 text-sm flex items-start gap-3 shadow-xs">
            <Lightbulb className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-black text-amber-950 mb-1 font-heading text-base">
                4. Sınıf Seviyesinde Altın Kural:
              </h4>
              <p className="leading-relaxed font-semibold text-slate-800">
                Bir sözcüğün anlamı, <strong>cümledeki kullanımına</strong> göre belirlenir. Tek başına bir sözcüğe doğrudan &quot;bu mecazdır&quot; diyemeyiz; içinde yer aldığı cümleyi dikkatlice okumalıyız!
              </p>
            </div>
          </div>

          {/* 3 Categories */}
          <div className="space-y-4">
            {PEDAGOGICAL_GUIDE.categories.map((cat, idx) => (
              <div
                key={idx}
                className="bg-amber-50/40 rounded-3xl p-5 border-2 border-yellow-200/80 space-y-3 shadow-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{cat.icon}</span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 font-heading">
                    {cat.name}
                  </h3>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed font-semibold">
                  {cat.definition}
                </p>

                {/* Examples */}
                <div className="bg-white rounded-2xl p-3.5 border border-amber-200 space-y-1.5 shadow-2xs">
                  <span className="text-xs font-black text-slate-500 uppercase tracking-wider block">
                    Örnek Cümleler:
                  </span>
                  {cat.examples.map((ex, exIdx) => (
                    <div key={exIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 font-bold">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5 stroke-[3]" />
                      <span>{ex}</span>
                    </div>
                  ))}
                </div>

                {/* Practical Trick */}
                <div className="text-xs font-black text-amber-950 bg-yellow-300 rounded-xl px-3.5 py-2 border border-yellow-400 flex items-center gap-2 shadow-2xs">
                  <Sparkles className="w-4 h-4 text-amber-900 shrink-0" />
                  <span>{cat.ruleTip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-amber-50 p-4 border-t-2 border-yellow-200 flex justify-end">
          <button
            id="guide-got-it-btn"
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm border-b-4 border-orange-700 shadow-md active:scale-95 transition-all"
          >
            Anladım, Yarışmaya Devam Et
          </button>
        </div>
      </div>
    </div>
  );
};
