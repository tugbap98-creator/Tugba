import React from 'react';
import { Team } from '../types';
import { X, Trophy, Plus, Minus, RotateCcw, Save } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface TeacherScoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  teams: Team[];
  onUpdateTeam: (index: number, updated: Partial<Team>) => void;
  onResetAllScores: () => void;
}

export const TeacherScoreModal: React.FC<TeacherScoreModalProps> = ({
  isOpen,
  onClose,
  teams,
  onUpdateTeam,
  onResetAllScores,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-orange-500 text-white p-5 sm:p-6 flex items-center justify-between border-b-4 border-orange-600">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-400 text-amber-950 flex items-center justify-center text-xl shadow-xs font-black">
              🏆
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-wider text-amber-100">
                Öğretmen / Yönetici Paneli
              </span>
              <h2 className="text-xl sm:text-2xl font-black font-heading">
                Puan ve Takım Yönetimi
              </h2>
            </div>
          </div>
          <button
            id="close-score-modal-btn"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-orange-600 hover:bg-orange-700 flex items-center justify-center transition-colors text-white shadow-xs"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <p className="text-xs text-slate-600 font-bold">
            Sınıf ortamında takım isimlerini, avatarlarını veya anlık puanları buradan kolayca düzenleyebilirsiniz:
          </p>

          <div className="space-y-3">
            {teams.map((team, index) => (
              <div
                key={team.id}
                className="bg-amber-50/50 border-2 border-yellow-200/80 rounded-3xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs"
              >
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <input
                    type="text"
                    value={team.avatar}
                    onChange={(e) => onUpdateTeam(index, { avatar: e.target.value })}
                    className="w-12 h-12 text-2xl text-center rounded-2xl bg-white border-2 border-amber-300 shadow-xs focus:ring-2 focus:ring-amber-400 outline-hidden"
                    title="Takım Emojisi"
                  />
                  <div className="grow">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider block">
                      Takım {index + 1} Adı
                    </label>
                    <input
                      type="text"
                      value={team.name}
                      onChange={(e) => onUpdateTeam(index, { name: e.target.value })}
                      className="text-sm font-black text-slate-800 bg-white border-2 border-amber-300 rounded-xl px-3 py-1.5 w-full max-w-[200px] focus:ring-2 focus:ring-amber-400 outline-hidden font-heading"
                    />
                  </div>
                </div>

                {/* Score Controls */}
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onUpdateTeam(index, { score: Math.max(0, team.score - 10) });
                    }}
                    className="px-2.5 py-1 rounded-xl bg-rose-100 text-rose-800 hover:bg-rose-200 text-xs font-black transition-colors border border-rose-200"
                  >
                    -10
                  </button>
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      onUpdateTeam(index, { score: Math.max(0, team.score - 5) });
                    }}
                    className="w-8 h-8 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 flex items-center justify-center font-black text-sm transition-colors border border-slate-300"
                  >
                    <Minus className="w-4 h-4" />
                  </button>

                  <div className="w-16 text-center">
                    <span className="text-xl font-black text-slate-900 font-heading">
                      {team.score}
                    </span>
                    <span className="text-[10px] font-black text-amber-800 block">Puan</span>
                  </div>

                  <button
                    onClick={() => {
                      soundManager.playCorrect();
                      onUpdateTeam(index, { score: team.score + 5 });
                    }}
                    className="w-8 h-8 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 flex items-center justify-center font-black text-sm transition-colors border border-emerald-300"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      soundManager.playCorrect();
                      onUpdateTeam(index, { score: team.score + 10 });
                    }}
                    className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-900 hover:bg-emerald-200 text-xs font-black transition-colors border border-emerald-300"
                  >
                    +10
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-amber-50 p-4 border-t-2 border-yellow-200 flex items-center justify-between">
          <button
            onClick={() => {
              if (window.confirm('Tüm takım puanlarını sıfırlamak istediğinize emin misiniz?')) {
                onResetAllScores();
              }
            }}
            className="flex items-center gap-1.5 text-xs font-black text-rose-600 hover:text-rose-800 hover:bg-rose-50 px-3.5 py-2 rounded-xl transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Puanları Sıfırla</span>
          </button>

          <button
            onClick={onClose}
            className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-black text-sm border-b-4 border-orange-700 shadow-md active:scale-95 transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Kaydet ve Kapat</span>
          </button>
        </div>
      </div>
    </div>
  );
};
