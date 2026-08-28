import React from 'react';
import { X, Printer, CheckCircle2 } from 'lucide-react';
import {
  ROUND_1_DATA,
  ROUND_2_DATA,
  ROUND_3_DATA,
  ROUND_5_DATA,
  ROUND_8_DATA,
} from '../data/competitionData';

interface PrintableWorksheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintableWorksheet: React.FC<PrintableWorksheetProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:p-0 print:bg-white print:static">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 print:my-0 print:border-none print:shadow-none print:w-full">
        {/* Print Modal Top Controls */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between no-print">
          <div className="flex items-center gap-2">
            <Printer className="w-5 h-5 text-amber-400" />
            <h3 className="font-bold text-sm sm:text-base">
              4. Sınıf Türkçe Çalışma Kağıdı ve Mini Sınav (Yazdırılabilir Format)
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs rounded-xl shadow-xs transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Yazdır / PDF Kaydet</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* The Printable Page Content */}
        <div className="p-6 sm:p-10 space-y-6 max-h-[80vh] overflow-y-auto print:max-h-none print:overflow-visible print:p-4 text-slate-900 font-sans">
          {/* School Worksheet Header */}
          <div className="border-2 border-slate-900 rounded-2xl p-4 sm:p-5 text-center space-y-2">
            <div className="flex justify-between items-center text-xs font-bold border-b border-slate-300 pb-2">
              <span>2025-2026 EĞİTİM ÖĞRETİM YILI</span>
              <span>4. SINIF TÜRKÇE DERSİ ETKİNLİĞİ</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-heading tracking-tight">
              GERÇEK, MECAZ VE TERİM ANLAM ÇALIŞMA KAĞIDI
            </h2>
            <div className="flex flex-wrap justify-between items-center text-xs font-bold pt-2 border-t border-slate-300 gap-2 text-left">
              <div>Adı Soyadı: ............................................................</div>
              <div>Sınıfı / Şubesi: 4 / .....</div>
              <div>Numarası: .............</div>
              <div>Puan: ........ / 100</div>
            </div>
          </div>

          {/* Section A: Gerçek, Mecaz, Terim Teşhis */}
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider bg-slate-100 p-2 rounded-lg border-l-4 border-amber-500">
              Bölüm A) Aşağıdaki cümlelerde altı çizili kelimelerin anlam türünü (Gerçek, Mecaz, Terim) karşılarındaki yay ayraç içine yazınız. (30 Puan)
            </h3>
            <div className="space-y-2 text-sm pl-2">
              {ROUND_1_DATA.map((item, idx) => (
                <div key={item.id} className="flex items-start justify-between gap-4 py-1 border-b border-slate-100">
                  <span className="font-medium">
                    {idx + 1}. {item.sentence}
                  </span>
                  <span className="font-bold whitespace-nowrap text-slate-500 print:text-black">
                    ( ................................. )
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: Terim Anlam Eşleştirme */}
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider bg-slate-100 p-2 rounded-lg border-l-4 border-indigo-500">
              Bölüm B) Verilen terimleri ait olduğu ders / alan ile eşleştiriniz. (25 Puan)
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm pl-2">
              <div className="space-y-1.5 border border-slate-200 p-3 rounded-xl">
                <span className="font-bold text-xs uppercase text-slate-500 block">Terimler:</span>
                {ROUND_3_DATA.slice(0, 5).map((t, idx) => (
                  <div key={t.id} className="font-medium">
                    {String.fromCharCode(65 + idx)}) <strong>{t.term}</strong>
                  </div>
                ))}
              </div>
              <div className="space-y-1.5 border border-slate-200 p-3 rounded-xl">
                <span className="font-bold text-xs uppercase text-slate-500 block">Ders / Alanlar:</span>
                {['Matematik', 'Fen Bilimleri', 'Müzik', 'Türkçe', 'Spor'].map((field, idx) => (
                  <div key={idx} className="font-medium">
                    ( ... ) {field}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section C: Çoktan Seçmeli Sorular */}
          <div className="space-y-3">
            <h3 className="text-sm font-black uppercase tracking-wider bg-slate-100 p-2 rounded-lg border-l-4 border-emerald-500">
              Bölüm C) Çoktan Seçmeli Soruları Cevaplayınız. (45 Puan)
            </h3>
            <div className="space-y-4 text-sm pl-2">
              {ROUND_5_DATA.slice(0, 3).map((q, idx) => (
                <div key={q.id} className="space-y-2">
                  <div className="font-bold">
                    {idx + 1}. {q.title}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-4">
                    {q.options.map((opt) => (
                      <div key={opt.id} className="text-xs sm:text-sm">
                        <strong>{opt.id})</strong> {opt.text}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Success Message */}
          <div className="border-t-2 border-dashed border-slate-300 pt-4 text-center text-xs font-bold text-slate-600">
            ⭐ Başarılar Dileriz! Türkçe Sevgisiyle Dolu Güzel Bir Ders Olsun. ⭐
          </div>
        </div>
      </div>
    </div>
  );
};
