import { useState, useEffect } from 'react';
import { LogOut, Sword, Brain, Heart, Shield, Zap, BookOpen } from 'lucide-react';
import { getJobTier, getNextJobTier } from '../../lib/data/progression';
import Character3D from '../Character/Character3D';
import QuizModal from '../Quiz/QuizModal';

const Dashboard = ({ user, selectedJob, onLogout }) => {
  const [playerStats, setPlayerStats] = useState({
    level: 1,
    currentXP: 0,
    totalXP: 100,
    questsCompleted: 0,
    accuracy: 0
  });

  const [showQuiz, setShowQuiz] = useState(false);
  const jobTier = getJobTier(selectedJob.id, playerStats.level);
  const nextTier = getNextJobTier(selectedJob.id, playerStats.level);

  const xpProgress = (playerStats.currentXP / playerStats.totalXP) * 100;

  const handleQuizComplete = (xpGained) => {
    setPlayerStats(prev => {
      let newXP = prev.currentXP + xpGained;
      let newLevel = prev.level;
      let totalXP = prev.totalXP;

      while (newXP >= totalXP) {
        newXP -= totalXP;
        newLevel += 1;
        totalXP = Math.floor(100 * Math.pow(1.15, newLevel - 1));
      }

      return {
        ...prev,
        level: newLevel,
        currentXP: newXP,
        totalXP: totalXP,
        questsCompleted: prev.questsCompleted + 1
      };
    });
    setShowQuiz(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white">{user?.displayName}</h1>
            <p className="text-purple-300">Level {playerStats.level} {jobTier?.name}</p>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-600/30 hover:bg-red-600/50 text-red-300 rounded-lg border border-red-500/50 transition-all duration-300"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-white/5 border border-purple-500/30 rounded-xl p-8 backdrop-blur">
              <h2 className="text-2xl font-bold text-white mb-6">Playground</h2>
              <div className="bg-gray-800/50 rounded-lg p-8 flex items-center justify-center min-h-96">
                <Character3D characterClass={selectedJob.id} level={playerStats.level} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/50 rounded-xl p-6 backdrop-blur">
              <div className="flex items-center gap-2 mb-3">
                <Heart className="w-5 h-5 text-red-400" />
                <span className="text-sm text-gray-300">HP</span>
              </div>
              <p className="text-2xl font-bold text-white">{jobTier?.statBonus?.hp || 100}</p>
            </div>

            <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/50 rounded-xl p-6 backdrop-blur">
              <div className="flex items-center gap-2 mb-3">
                <Brain className="w-5 h-5 text-blue-400" />
                <span className="text-sm text-gray-300">MP (Intellect)</span>
              </div>
              <p className="text-2xl font-bold text-white">{jobTier?.statBonus?.mp || 50}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/50 rounded-xl p-6 backdrop-blur">
              <div className="flex items-center gap-2 mb-3">
                <Zap className="w-5 h-5 text-purple-400" />
                <span className="text-sm text-gray-300">ATK</span>
              </div>
              <p className="text-2xl font-bold text-white">{jobTier?.statBonus?.atk || 10}</p>
            </div>

            <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/50 rounded-xl p-6 backdrop-blur">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-green-400" />
                <span className="text-sm text-gray-300">DEF</span>
              </div>
              <p className="text-2xl font-bold text-white">{jobTier?.statBonus?.def || 5}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-purple-500/30 rounded-xl p-6 backdrop-blur">
            <h3 className="text-lg font-semibold text-white mb-4">Progress</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-300">Level {playerStats.level}</span>
                  <span className="text-sm text-gray-400">{playerStats.currentXP} / {playerStats.totalXP} XP</span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 h-full transition-all duration-500"
                    style={{ width: `${xpProgress}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-purple-500/30 rounded-xl p-6 backdrop-blur">
            <h3 className="text-lg font-semibold text-white mb-4">Statistics</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-300">Quests Completed:</span>
                <span className="text-white font-semibold">{playerStats.questsCompleted}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Accuracy:</span>
                <span className="text-white font-semibold">{playerStats.accuracy}%</span>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-purple-500/30 rounded-xl p-6 backdrop-blur">
            <h3 className="text-lg font-semibold text-white mb-4">Passive Perk</h3>
            <div className="text-sm">
              <p className="text-yellow-400 font-semibold mb-1">{selectedJob.passive.name}</p>
              <p className="text-gray-300">{selectedJob.passive.effect}</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex gap-4">
          <button
            onClick={() => setShowQuiz(true)}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
          >
            <BookOpen className="w-5 h-5" />
            Mulai Quiz
          </button>
        </div>
      </div>

      {showQuiz && (
        <QuizModal
          job={selectedJob}
          playerLevel={playerStats.level}
          onComplete={handleQuizComplete}
          onClose={() => setShowQuiz(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
