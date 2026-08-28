import React from 'react';
import { Team } from '../types';
import { Trophy, Plus, Minus, CheckCircle, Flame } from 'lucide-react';
import { soundManager } from '../utils/audio';

interface ScoreBoardProps {
  teams: Team[];
  activeTeamIndex: number;
  onSelectActiveTeam: (index: number) => void;
  onUpdateScore: (teamId: string, delta: number) => void;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({
  teams,
  activeTeamIndex,
  onSelectActiveTeam,
  onUpdateScore,
}) => {
  // Sort teams for rank badge preview
  const sortedScores = [...teams].sort((a, b) => b.score - a.score);
  const highestScore = sortedScores[0]?.score || 0;

  // Vibrant Palette background configurations for the 4 teams
  const teamThemeConfig = [
    {
      bg: 'bg-red-100/95',
      border: 'border-red-200',
      avatarBg: 'bg-red-500',
      avatarBorder: 'border-red-200',
      titleColor: 'text-red-700',
      scoreColor: 'text-red-600',
      subColor: 'text-red-400',
    },
    {
      bg: 'bg-blue-100/95',
      border: 'border-blue-200',
      avatarBg: 'bg-blue-500',
      avatarBorder: 'border-blue-200',
      titleColor: 'text-blue-700',
      scoreColor: 'text-blue-600',
      subColor: 'text-blue-400',
    },
    {
      bg: 'bg-emerald-100/95',
      border: 'border-emerald-200',
      avatarBg: 'bg-emerald-500',
      avatarBorder: 'border-emerald-200',
      titleColor: 'text-emerald-700',
      scoreColor: 'text-emerald-600',
      subColor: 'text-emerald-400',
    },
    {
      bg: 'bg-amber-100/95',
      border: 'border-amber-200',
      avatarBg: 'bg-amber-400',
      avatarBorder: 'border-amber-200',
      titleColor: 'text-amber-800',
      scoreColor: 'text-amber-700',
      subColor: 'text-amber-500',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-2 no-print">
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-b-4 border-yellow-200 shadow-md">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-orange-400 text-white flex items-center justify-center font-bold text-base shadow-xs">
              <Trophy className="w-4 h-4" />
            </span>
            <h2 className="text-sm sm:text-base font-black text-slate-800 tracking-tight font-heading uppercase">
              Canlı Takım Skor Tablosu
            </h2>
            <span className="text-[11px] font-bold text-orange-700 bg-yellow-100 px-2.5 py-0.5 rounded-full border border-yellow-300">
              Sırayı Değiştirmek İçin Takıma Dokunun
            </span>
          </div>

          <div className="text-xs font-black text-slate-700 flex items-center gap-2 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
            <span className="text-slate-500">Sıradaki Takım:</span>
            <span className={`px-2.5 py-0.5 rounded-full text-white text-xs font-black ${teams[activeTeamIndex]?.bgGradient}`}>
              {teams[activeTeamIndex]?.avatar} {teams[activeTeamIndex]?.name}
            </span>
          </div>
        </div>

        {/* 4 Team Cards Grid in Vibrant Palette Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {teams.map((team, index) => {
            const isActive = index === activeTeamIndex;
            const isLeading = team.score > 0 && team.score === highestScore;
            const theme = teamThemeConfig[index % teamThemeConfig.length];

            return (
              <div
                key={team.id}
                id={`team-card-${team.id}`}
                onClick={() => {
                  soundManager.playClick();
                  onSelectActiveTeam(index);
                }}
                className={`relative rounded-[2rem] p-4 sm:p-5 transition-all cursor-pointer border-4 border-white shadow-lg text-center flex flex-col items-center justify-between select-none ${
                  theme.bg
                } ${
                  isActive
                    ? 'ring-4 ring-orange-500 scale-[1.03] shadow-xl z-10'
                    : 'opacity-85 hover:opacity-100 hover:scale-[1.01]'
                }`}
              >
                {/* Active Turn Indicator */}
                {isActive && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] sm:text-xs font-black uppercase px-3 py-0.5 rounded-full shadow-md flex items-center gap-1 border-2 border-white">
                    <CheckCircle className="w-3 h-3 stroke-[3]" /> Sıra Sizde
                  </div>
                )}

                {/* Leading Trophy Badge */}
                {isLeading && (
                  <div className="absolute -top-3 right-2 bg-yellow-400 text-amber-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-md flex items-center gap-0.5 border border-yellow-200">
                    👑 Lider
                  </div>
                )}

                {/* Circle Avatar */}
                <div
                  className={`w-14 h-14 sm:w-16 sm:h-16 ${theme.avatarBg} rounded-full border-4 ${theme.avatarBorder} mb-2 flex items-center justify-center text-2xl sm:text-3xl shadow-md`}
                >
                  {team.avatar}
                </div>

                {/* Team Name */}
                <h3 className={`font-black text-sm sm:text-base font-heading ${theme.titleColor} line-clamp-1`}>
                  {team.name}
                </h3>
                <p className={`text-[10px] font-extrabold uppercase tracking-wider ${theme.subColor} mb-2`}>
                  Takım {index + 1}
                </p>

                {/* Score Pill in white with inner shadow */}
                <div className="mt-1 bg-white px-5 py-1.5 rounded-full text-2xl sm:text-3xl font-black shadow-inner flex items-center justify-center w-full max-w-[130px]">
                  <span className={`font-heading tracking-tight ${theme.scoreColor}`}>
                    {team.score}
                  </span>
                </div>

                {/* Teacher Quick Adjust Buttons */}
                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/60 w-full justify-center">
                  <button
                    id={`team-${team.id}-minus-btn`}
                    onClick={(e) => {
                      e.stopPropagation();
                      soundManager.playClick();
                      onUpdateScore(team.id, -5);
                    }}
                    title="5 Puan Düşür"
                    className="w-7 h-7 rounded-full bg-white hover:bg-rose-50 hover:text-rose-600 text-slate-700 flex items-center justify-center text-xs font-black shadow-sm transition-transform active:scale-90 border border-slate-200"
                  >
                    <Minus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>

                  <span className="text-[10px] font-bold text-slate-500 uppercase">+/- 5</span>

                  <button
                    id={`team-${team.id}-plus-btn`}
                    onClick={(e) => {
                      e.stopPropagation();
                      soundManager.playCorrect();
                      onUpdateScore(team.id, 5);
                    }}
                    title="5 Puan Ekle"
                    className="w-7 h-7 rounded-full bg-white hover:bg-emerald-50 hover:text-emerald-700 text-slate-700 flex items-center justify-center text-xs font-black shadow-sm transition-transform active:scale-90 border border-slate-200"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

