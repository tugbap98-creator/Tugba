import React, { useState } from 'react';
import { Team } from './types';
import { INITIAL_TEAMS } from './data/competitionData';
import { soundManager } from './utils/audio';

import { Header } from './components/Header';
import { ScoreBoard } from './components/ScoreBoard';
import { PedagogicalGuideModal } from './components/PedagogicalGuideModal';
import { TeacherScoreModal } from './components/TeacherScoreModal';
import { PrintableWorksheet } from './components/PrintableWorksheet';

// 10 Round Components
import { Round1QuickDiagnosis } from './components/rounds/Round1QuickDiagnosis';
import { Round2MeaningDetective } from './components/rounds/Round2MeaningDetective';
import { Round3TermHunter } from './components/rounds/Round3TermHunter';
import { Round4WheelChallenge } from './components/rounds/Round4WheelChallenge';
import { Round5OddOneOut } from './components/rounds/Round5OddOneOut';
import { Round6WordSortingBasket } from './components/rounds/Round6WordSortingBasket';
import { Round7SentenceCompletion } from './components/rounds/Round7SentenceCompletion';
import { Round8TrueFalseCards } from './components/rounds/Round8TrueFalseCards';
import { Round9DuelChampionship } from './components/rounds/Round9DuelChampionship';
import { Round10GrandFinale } from './components/rounds/Round10GrandFinale';

import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 10;

  // Teams state
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [activeTeamIndex, setActiveTeamIndex] = useState<number>(0);

  // Audio state
  const [isSoundOn, setIsSoundOn] = useState<boolean>(true);

  // Modals
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isScoreModalOpen, setIsScoreModalOpen] = useState<boolean>(false);
  const [isPrintOpen, setIsPrintOpen] = useState<boolean>(false);

  // Next team turn rotation
  const handleNextTurn = () => {
    setActiveTeamIndex((prev) => (prev + 1) % teams.length);
  };

  // Award points to active team
  const handleAwardPoints = (points: number) => {
    setTeams((prev) =>
      prev.map((team, idx) =>
        idx === activeTeamIndex ? { ...team, score: team.score + points } : team
      )
    );
  };

  // Manual score adjustment by delta
  const handleUpdateScore = (teamId: string, delta: number) => {
    setTeams((prev) =>
      prev.map((team) =>
        team.id === teamId ? { ...team, score: Math.max(0, team.score + delta) } : team
      )
    );
  };

  // Update team properties (name, avatar, etc.)
  const handleUpdateTeam = (index: number, updated: Partial<Team>) => {
    setTeams((prev) =>
      prev.map((team, idx) => (idx === index ? { ...team, ...updated } : team))
    );
  };

  // Reset scores
  const handleResetAllScores = () => {
    setTeams((prev) => prev.map((t) => ({ ...t, score: 0 })));
  };

  // Reset entire game
  const handleResetGame = () => {
    setTeams(INITIAL_TEAMS);
    setActiveTeamIndex(0);
    setCurrentPage(1);
  };

  // Toggle audio
  const handleToggleSound = () => {
    const nextState = !isSoundOn;
    setIsSoundOn(nextState);
    soundManager.setEnabled(nextState);
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const activeTeam = teams[activeTeamIndex] || teams[0];

  return (
    <div className="min-h-screen bg-[#FFFBEB] text-slate-800 flex flex-col font-sans selection:bg-amber-300 selection:text-amber-950">
      {/* App Header */}
      <Header
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
        isSoundOn={isSoundOn}
        onToggleSound={handleToggleSound}
        onOpenGuide={() => setIsGuideOpen(true)}
        onOpenPrint={() => setIsPrintOpen(true)}
        onOpenScoreEditor={() => setIsScoreModalOpen(true)}
        onResetGame={handleResetGame}
      />

      {/* Live Scoreboard */}
      <ScoreBoard
        teams={teams}
        activeTeamIndex={activeTeamIndex}
        onSelectActiveTeam={setActiveTeamIndex}
        onUpdateScore={handleUpdateScore}
      />

      {/* Main Interactive Round Container */}
      <main className="grow max-w-7xl mx-auto px-4 py-4 sm:py-6 w-full">
        {currentPage === 1 && (
          <Round1QuickDiagnosis
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 2 && (
          <Round2MeaningDetective
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 3 && (
          <Round3TermHunter
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 4 && (
          <Round4WheelChallenge
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 5 && (
          <Round5OddOneOut
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 6 && (
          <Round6WordSortingBasket
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 7 && (
          <Round7SentenceCompletion
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 8 && (
          <Round8TrueFalseCards
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 9 && (
          <Round9DuelChampionship
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
          />
        )}

        {currentPage === 10 && (
          <Round10GrandFinale
            teams={teams}
            activeTeam={activeTeam}
            onAwardPoints={handleAwardPoints}
            onNextTurn={handleNextTurn}
            onOpenPrint={() => setIsPrintOpen(true)}
            onRestartAll={handleResetGame}
          />
        )}
      </main>

      {/* Floating Bottom Navigation for Classroom Smartboard */}
      <footer className="max-w-7xl mx-auto w-full px-4 pb-6 pt-2 no-print">
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-b-4 border-yellow-200 shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            id="prev-page-btn"
            disabled={currentPage === 1}
            onClick={() => {
              soundManager.playWhoosh();
              handlePageChange(currentPage - 1);
            }}
            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-black border-b-4 transition-all active:scale-95 ${
              currentPage === 1
                ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 border-slate-200'
                : 'text-amber-900 bg-amber-100 hover:bg-amber-200 border-amber-300 shadow-sm'
            }`}
          >
            <ChevronLeft className="w-5 h-5 stroke-[3]" />
            <span>Önceki Sayfa ({currentPage > 1 ? currentPage - 1 : 1})</span>
          </button>

          {/* Segmented Progress Tracker */}
          <div className="flex-1 w-full max-w-md flex flex-col items-center gap-1.5">
            <div className="flex items-center justify-between w-full text-xs font-black text-slate-700">
              <span className="text-orange-600 uppercase tracking-wider">
                Yarışma İlerlemesi
              </span>
              <span className="bg-orange-500 text-white px-2.5 py-0.5 rounded-full text-[11px] shadow-xs">
                %{Math.round((currentPage / totalPages) * 100)} Tamamlandı ({currentPage} / {totalPages})
              </span>
            </div>

            {/* Segmented Progress Bar */}
            <div className="w-full h-3.5 bg-amber-100 rounded-full overflow-hidden flex gap-1 p-0.5 border border-amber-200 shadow-inner">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <div
                  key={idx}
                  className={`h-full flex-1 rounded-full transition-all duration-300 ${
                    idx < currentPage
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 shadow-xs'
                      : 'bg-white/60'
                  }`}
                />
              ))}
            </div>
          </div>

          <button
            id="next-page-btn"
            disabled={currentPage === totalPages}
            onClick={() => {
              soundManager.playWhoosh();
              handlePageChange(currentPage + 1);
            }}
            className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl text-xs sm:text-sm font-black border-b-4 transition-all active:scale-95 shadow-md ${
              currentPage === totalPages
                ? 'opacity-40 cursor-not-allowed text-slate-400 bg-slate-100 border-slate-200'
                : 'bg-orange-500 hover:bg-orange-600 text-white border-orange-700'
            }`}
          >
            <span>Sonraki Sayfa ({currentPage < totalPages ? currentPage + 1 : 10})</span>
            <ChevronRight className="w-5 h-5 stroke-[3]" />
          </button>
        </div>
      </footer>

      {/* Modals */}
      <PedagogicalGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      <TeacherScoreModal
        isOpen={isScoreModalOpen}
        onClose={() => setIsScoreModalOpen(false)}
        teams={teams}
        onUpdateTeam={handleUpdateTeam}
        onResetAllScores={handleResetAllScores}
      />

      <PrintableWorksheet
        isOpen={isPrintOpen}
        onClose={() => setIsPrintOpen(false)}
      />
    </div>
  );
}
