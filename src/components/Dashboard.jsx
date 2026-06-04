import { useState, useEffect } from 'react';
import { Award, BookOpen, Flame, Compass, Play, AlertCircle, ArrowUpRight } from 'lucide-react';
import { lessonsData } from '../data/lessonsData';

export default function Dashboard({ stats, xpInfo, streakInfo, setTab }) {
  const [quoteIdx, setQuoteIdx] = useState(0);

  const motQuotes = [
    { q: '"The exam doesn\'t test how smart you are — it tests who prepared."', s: 'Every trick you learn now is a mark in the bank.' },
    { q: '"3 days is 72 hours. 72 hours is enough."', s: 'Most toppers cram in the last 3 days. You\'re on track.' },
    { q: '"You don\'t need to be motivated. You need to start."', s: 'Motivation follows action, not the other way around.' },
    { q: '"Wrong answers teach more than right ones."', s: 'Don\'t skip the shortcut. That\'s where the learning is.' },
    { q: '"The cutoff is a number. You just need to be above it."', s: 'You don\'t need to be perfect. Just better than most.' }
  ];

  // Rotate quotes
  useEffect(() => {
    const interval = setInterval(() => {
      setQuoteIdx(prev => (prev + 1) % motQuotes.length);
    }, 12000);
    return () => clearInterval(interval);
  }, [motQuotes.length]);

  // Calculation for progress percentage
  const overallProgress = Math.round(((stats?.totalSolved || 0) / 50) * 100); // Target 50 questions for complete proficiency
  const cappedProgress = Math.min(overallProgress, 100);

  return (
    <div className="space-y-6">
      
      {/* Welcome & Motivational Quote */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Profile Card & XP */}
        <div className="glass-panel border-gray-800 rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-violet-950/60 border border-violet-850 flex items-center justify-center text-violet-400 font-bold text-xl relative">
              <Award className="w-6 h-6 text-violet-400" />
            </div>
            <div>
              <h4 className="text-gray-100 font-bold text-base leading-tight">Welcome, Scholar</h4>
              <span className="text-violet-400 text-xs font-semibold uppercase tracking-wider">{xpInfo.rank}</span>
            </div>
          </div>

          <div className="my-5 space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-gray-400">
              <span>Level {xpInfo.level}</span>
              <span>{xpInfo.xp} / {xpInfo.nextLevelXp} XP</span>
            </div>
            <div className="h-2 bg-gray-950 rounded-full overflow-hidden border border-gray-900">
              <div 
                className="h-full bg-gradient-to-r from-violet-600 to-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${(xpInfo.xp / xpInfo.nextLevelXp) * 100}%` }}
              />
            </div>
          </div>

          <div className="text-[10px] text-gray-500 font-medium">
            Solve questions and complete topics to level up.
          </div>
        </div>

        {/* Motivational Banner */}
        <div className="glass-panel border-violet-900/40 bg-violet-950/10 rounded-2xl p-5 md:col-span-2 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 bg-violet-600/5 rounded-full blur-3xl" />
          
          <div className="space-y-2">
            <div className="text-violet-400 text-[10px] uppercase font-extrabold tracking-widest">
              Daily Boost
            </div>
            <p className="text-gray-100 font-semibold text-base md:text-lg italic leading-relaxed transition-all duration-500">
              {motQuotes[quoteIdx].q}
            </p>
          </div>
          
          <div className="text-xs text-violet-300/80 font-medium mt-4">
            — {motQuotes[quoteIdx].s}
          </div>
        </div>

      </div>

      {/* Stats Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="glass-panel border-gray-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-500">Solve Streak</span>
            <div className="text-2xl font-black text-gray-100 mt-1">{streakInfo.currentStreak} Days</div>
          </div>
          <Flame className={`w-8 h-8 ${streakInfo.currentStreak > 0 ? 'text-yellow-500 fill-yellow-500/10' : 'text-gray-700'}`} />
        </div>

        <div className="glass-panel border-gray-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-500">Accuracy Rate</span>
            <div className="text-2xl font-black text-green-400 mt-1">
              {(stats?.totalSolved || 0) > 0 ? Math.round(((stats?.correctSolved || 0) / stats.totalSolved) * 100) : 0}%
            </div>
          </div>
          <Compass className="w-8 h-8 text-green-500" />
        </div>

        <div className="glass-panel border-gray-800 rounded-xl p-4 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-gray-500">Total Solved</span>
            <div className="text-2xl font-black text-blue-400 mt-1">{stats?.totalSolved || 0} Questions</div>
          </div>
          <BookOpen className="w-8 h-8 text-blue-500" />
        </div>

        {/* 3 Days Exam Countdown */}
        <div className="glass-panel border-red-950/40 bg-red-950/5 rounded-xl p-4 flex items-center justify-between border border-red-500/20">
          <div>
            <span className="text-[10px] uppercase font-bold text-red-400 tracking-wider">Exam Countdown</span>
            <div className="text-lg font-black text-gray-100 mt-1">3 Days Remaining</div>
          </div>
          <AlertCircle className="w-8 h-8 text-red-500 animate-pulse" />
        </div>

      </div>

      {/* Main Roadmap / Content Tracks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Roadmap Tracks */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-bold text-gray-300 uppercase tracking-widest">Syllabus Mastery Map</h3>
          
          <div className="space-y-3">
            {lessonsData.map(track => {
              const solvedInTrack = (stats?.byCategory && stats.byCategory[track.id]) || 0;
              // Simple track progress calculation
              const trackProgress = Math.min(Math.round((solvedInTrack / 15) * 100), 100);
              
              return (
                <div key={track.id} className="glass-panel glass-panel-hover border-gray-800 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1.5 max-w-md">
                    <h4 className="text-gray-100 font-bold text-base flex items-center gap-2">
                      {track.title}
                      <span className="text-[10px] bg-gray-900 border border-gray-850 px-2 py-0.5 rounded text-gray-500 font-semibold">
                        {track.topics.length} Modules
                      </span>
                    </h4>
                    <p className="text-gray-400 text-xs">{track.description}</p>
                  </div>

                  <div className="flex items-center gap-6 justify-between md:justify-end">
                    <div className="text-right">
                      <div className="text-xs font-semibold text-gray-300">{trackProgress}% Done</div>
                      <div className="text-[10px] text-gray-500 mt-0.5">{solvedInTrack} Solved</div>
                    </div>
                    
                    <button
                      onClick={() => setTab('learn')}
                      className="bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 px-3.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition"
                    >
                      Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Widgets */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-gray-300 uppercase tracking-widest">Speed Drill Center</h3>

          <div className="glass-panel border-gray-800 rounded-2xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-gray-300">Target Proficiency</h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              Completing 50 questions with an accuracy above 80% marks you ready for full recruitment test cutoffs.
            </p>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold text-gray-400">
                <span>Hub Completion</span>
                <span>{cappedProgress}%</span>
              </div>
              <div className="h-2 bg-gray-950 rounded-full overflow-hidden border border-gray-900">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 rounded-full transition-all duration-500"
                  style={{ width: `${cappedProgress}%` }}
                />
              </div>
            </div>

            <button
              onClick={() => setTab('practice')}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 hover:scale-[1.02] text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition duration-200 shadow-md shadow-violet-500/10"
            >
              <Play className="w-4 h-4 fill-white" /> Launch Practice Simulator
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
