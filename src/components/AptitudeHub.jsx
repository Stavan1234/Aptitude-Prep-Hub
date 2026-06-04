import { useState } from 'react';
import { 
  LayoutDashboard, 
  BookOpen, 
  Zap, 
  Flame, 
  Trophy, 
  Info,
  ChevronRight,
  TrendingUp,
  Brain
} from 'lucide-react';
import Dashboard from './Dashboard';
import Visualizers from './Visualizers';
import PracticeSession from './PracticeSession';
import Latex, { LessonTextRenderer } from './Latex';
import { lessonsData } from '../data/lessonsData';
import { staticQuestions } from '../data/questionsData';

export default function AptitudeHub() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [practiceTopicFilter, setPracticeTopicFilter] = useState('all');
  const [visualizerInitialTab, setVisualizerInitialTab] = useState('lcm');

  // Global State
  // Global State with lazy initialization
  const [xpInfo, setXpInfo] = useState(() => {
    try {
      const saved = localStorage.getItem('apt_xpInfo');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return { xp: 0, level: 1, rank: 'Aptitude Novice', nextLevelXp: 100, ...parsed };
        }
      }
    } catch (e) {
      console.error("Error parsing user state apt_xpInfo from localStorage:", e);
    }
    return { xp: 0, level: 1, rank: 'Aptitude Novice', nextLevelXp: 100 };
  });

  const [stats, setStats] = useState(() => {
    const defaultStats = {
      totalSolved: 0,
      correctSolved: 0,
      byCategory: { quant: 0, logical: 0, verbal: 0 }
    };
    try {
      const saved = localStorage.getItem('apt_stats');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return {
            ...defaultStats,
            ...parsed,
            byCategory: {
              ...defaultStats.byCategory,
              ...(parsed.byCategory || {})
            }
          };
        }
      }
    } catch (e) {
      console.error("Error parsing user state apt_stats from localStorage:", e);
    }
    return defaultStats;
  });

  const [streakInfo, setStreakInfo] = useState(() => {
    const defaultStreak = { currentStreak: 0, bestStreak: 0, totalSolved: 0 };
    try {
      const saved = localStorage.getItem('apt_streakInfo');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return { ...defaultStreak, ...parsed };
        }
      }
    } catch (e) {
      console.error("Error parsing user state apt_streakInfo from localStorage:", e);
    }
    return defaultStreak;
  });

  // Save State Helper
  const saveState = (newXp, newStats, newStreak) => {
    localStorage.setItem('apt_xpInfo', JSON.stringify(newXp));
    localStorage.setItem('apt_stats', JSON.stringify(newStats));
    localStorage.setItem('apt_streakInfo', JSON.stringify(newStreak));
  };

  // Get Rank Name by XP Level
  const getRankName = (xp) => {
    if (xp < 150) return 'Aptitude Novice';
    if (xp < 400) return 'Work Apprentice';
    if (xp < 800) return 'Relative Speed Pro';
    if (xp < 1500) return 'Shortcut Guru';
    return 'Placement Legend';
  };

  // Handle Question Submission Reward
  const handleAnswerSubmitted = ({ isCorrect, underTimeLimit, topic }) => {
    let xpGain;
    
    if (isCorrect) {
      xpGain = underTimeLimit ? 10 : 5; // Reward fast correct answers
    } else {
      xpGain = -2; // Small penalty to discourage random spam/guessing
    }

    // 1. Calculate XP Info
    let newXp = xpInfo.xp + xpGain;
    if (newXp < 0) newXp = 0;

    let newLevel = xpInfo.level;
    let newNextLevelXp = xpInfo.nextLevelXp;

    // Level up logic (increases by 100 per level)
    if (newXp >= newNextLevelXp) {
      newXp = newXp - newNextLevelXp;
      newLevel += 1;
      newNextLevelXp = newLevel * 100;
      alert(`🎉 Level Up! You are now Level ${newLevel}! Keep pushing!`);
    }

    const updatedXp = {
      xp: newXp,
      level: newLevel,
      rank: getRankName(newXp + (newLevel - 1) * (newLevel * 50)),
      nextLevelXp: newNextLevelXp
    };

    // 2. Update stats
    // Determine category based on active practice session
    const activeCategory = topic || (selectedTopic ? selectedTopic.categoryId : 'quant');
    
    const updatedStats = {
      totalSolved: stats.totalSolved + 1,
      correctSolved: stats.correctSolved + (isCorrect ? 1 : 0),
      byCategory: {
        ...stats.byCategory,
        [activeCategory]: (stats.byCategory[activeCategory] || 0) + (isCorrect ? 1 : 0)
      }
    };

    // 3. Update Streak
    const updatedStreak = {
      currentStreak: isCorrect ? streakInfo.currentStreak + 1 : 0, // Reset to 0 on incorrect to enforce care
      bestStreak: isCorrect && (streakInfo.currentStreak + 1 > streakInfo.bestStreak) 
        ? streakInfo.currentStreak + 1 
        : streakInfo.bestStreak,
      totalSolved: streakInfo.totalSolved + 1
    };

    setXpInfo(updatedXp);
    setStats(updatedStats);
    setStreakInfo(updatedStreak);

    saveState(updatedXp, updatedStats, updatedStreak);
  };

  const handleResetAll = () => {
    if (window.confirm("Are you sure you want to reset all your progress, levels, and streaks?")) {
      const defaultXp = { xp: 0, level: 1, rank: 'Aptitude Novice', nextLevelXp: 100 };
      const defaultStats = {
        totalSolved: 0,
        correctSolved: 0,
        byCategory: { quant: 0, logical: 0, verbal: 0 }
      };
      const defaultStreak = { currentStreak: 0, bestStreak: 0, totalSolved: 0 };
      
      setXpInfo(defaultXp);
      setStats(defaultStats);
      setStreakInfo(defaultStreak);
      saveState(defaultXp, defaultStats, defaultStreak);
      setActiveTab('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#080b13] flex flex-col md:flex-row">
      
      {/* Sidebar Navigation */}
      <aside className={`w-full md:w-64 bg-[#0f1322]/85 border-r border-gray-800 p-6 flex flex-col justify-between md:sticky md:top-0 md:h-screen ${isFocusMode ? 'hidden' : 'flex'}`}>
        <div className="space-y-8">
          
          {/* Logo Header */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center shadow shadow-violet-500/20">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-gray-100 font-black text-sm tracking-wider uppercase">Aptitude Hub</h1>
              <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Mastery Engine</span>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1.5">
            <button
              onClick={() => { setActiveTab('dashboard'); setSelectedTopic(null); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition duration-200 ${
                activeTab === 'dashboard'
                  ? 'bg-violet-600 text-white shadow shadow-violet-600/10'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900/30'
              }`}
            >
              <LayoutDashboard className="w-4.5 h-4.5" />
              Dashboard
            </button>

            <button
              onClick={() => setActiveTab('learn')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition duration-200 ${
                activeTab === 'learn'
                  ? 'bg-violet-600 text-white shadow shadow-violet-600/10'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900/30'
              }`}
            >
              <BookOpen className="w-4.5 h-4.5" />
              Study Syllabus
            </button>

            <button
              onClick={() => setActiveTab('practice')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition duration-200 ${
                activeTab === 'practice'
                  ? 'bg-violet-600 text-white shadow shadow-violet-600/10'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900/30'
              }`}
            >
              <Zap className="w-4.5 h-4.5" />
              Practice Simulator
            </button>

            <button
              onClick={() => setActiveTab('visualizers')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition duration-200 ${
                activeTab === 'visualizers'
                  ? 'bg-violet-600 text-white shadow shadow-violet-600/10'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900/30'
              }`}
            >
              <Trophy className="w-4.5 h-4.5" />
              Interactive Visualizers
            </button>
          </nav>
        </div>

        {/* User Mini Profile & Reset */}
        <div className="pt-6 border-t border-gray-850 mt-6 space-y-4">
          <div className="flex items-center gap-2 bg-gray-950/60 p-3 border border-gray-850 rounded-xl">
            <Flame className="w-5 h-5 text-yellow-500 fill-yellow-500/10" />
            <div>
              <div className="text-[10px] uppercase font-bold text-gray-500">Streak</div>
              <div className="text-xs font-bold text-gray-200">{streakInfo.currentStreak} Correct</div>
            </div>
          </div>

          <button
            onClick={handleResetAll}
            className="w-full flex items-center justify-center gap-1.5 py-2 hover:bg-red-950/20 border border-transparent hover:border-red-900/40 text-red-500 rounded-lg text-[10px] font-bold uppercase tracking-wider transition"
          >
            Reset Progress
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-5xl mx-auto w-full">
        
        {/* Render Tab Contents */}
        {activeTab === 'dashboard' && (
          <Dashboard 
            stats={stats} 
            xpInfo={xpInfo} 
            streakInfo={streakInfo} 
            setTab={setActiveTab} 
          />
        )}

        {activeTab === 'learn' && (
          <LearnBrowser 
            selectedTopic={selectedTopic} 
            setSelectedTopic={setSelectedTopic} 
            setTab={setActiveTab}
            setPracticeTopicFilter={setPracticeTopicFilter}
            setVisualizerInitialTab={setVisualizerInitialTab}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeSession 
            key={practiceTopicFilter}
            onAnswerSubmitted={handleAnswerSubmitted} 
            streakInfo={streakInfo} 
            isFocusMode={isFocusMode}
            onFocusModeToggle={setIsFocusMode}
            topicFilter={practiceTopicFilter}
            onTopicFilterChange={setPracticeTopicFilter}
          />
        )}

        {activeTab === 'visualizers' && <Visualizers initialTab={visualizerInitialTab} />}

      </main>
    </div>
  );
}

// Subcomponent: Learn Browser for Study Syllabus Tab
function LearnBrowser({ selectedTopic, setSelectedTopic, setTab, setPracticeTopicFilter, setVisualizerInitialTab }) {
  
  // Helper to count questions dynamically per subtopic
  const getQuestionCount = (topicTitle) => {
    let subtopicName = topicTitle;
    if (topicTitle === 'Speed, Distance & Time') subtopicName = 'Speed & Distance';
    if (topicTitle === 'Percentages & Successive Changes') subtopicName = 'Percentages';
    if (topicTitle === 'Mixtures & Alligations') subtopicName = 'Mixtures & Alligations';
    if (topicTitle === 'Number & Letter Series') subtopicName = 'Series';
    if (topicTitle === 'Coding & Decoding') subtopicName = 'Coding-Decoding';
    return staticQuestions.filter(q => q.subtopic === subtopicName).length;
  };

  if (selectedTopic) {
    const qCount = getQuestionCount(selectedTopic.title);
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedTopic(null)}
          className="text-xs font-bold text-gray-400 hover:text-gray-200 flex items-center gap-1.5 transition-colors"
        >
          ← Back to Syllabus
        </button>

        <div className="glass-panel border-gray-800 rounded-2xl p-6 md:p-8 space-y-8">
          
          {/* Header Section */}
          <div className="border-b border-gray-800 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] bg-violet-950/40 border border-violet-850 text-violet-400 font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                {selectedTopic.categoryName}
              </span>
              <h2 className="text-2xl font-black text-gray-100 mt-2">{selectedTopic.title}</h2>
              <span className="text-[10px] text-gray-400 font-medium block mt-1">
                {qCount > 0 ? `${qCount} static questions loaded in practice pool` : 'Procedural generator loaded'}
              </span>
            </div>
            
            <div className="flex flex-wrap gap-2.5">
              {['Time & Work', 'Speed, Distance & Time'].includes(selectedTopic.title) && (
                <button
                  onClick={() => {
                    setVisualizerInitialTab(selectedTopic.title === 'Time & Work' ? 'lcm' : 'train');
                    setTab('visualizers');
                  }}
                  className="bg-slate-850 hover:bg-slate-800 text-violet-400 border border-violet-500/30 hover:border-violet-500/50 font-bold px-4.5 py-2.5 rounded-xl text-xs transition duration-200 flex items-center gap-1.5 shadow"
                >
                  <Trophy className="w-4 h-4" /> Visual Simulator
                </button>
              )}
              <button
                onClick={() => {
                  setPracticeTopicFilter(selectedTopic.id);
                  setTab('practice');
                }}
                className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold px-4.5 py-2.5 rounded-xl text-xs transition duration-200 flex items-center gap-1.5 shadow-md shadow-violet-500/10 hover:scale-[1.02]"
              >
                <Zap className="w-4 h-4" /> Solve Practice
              </button>
            </div>
          </div>

          {/* 2-Column Split Grid for Desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            
            {/* Left Column: Concept and Formulas */}
            <div className="space-y-6">
              
              {/* Concept Block */}
              <div className="space-y-4 bg-gray-950/40 p-6 rounded-2xl border border-gray-850 shadow-sm">
                <h3 className="text-gray-100 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                  <Info className="w-4.5 h-4.5 text-violet-400" /> 1. Concept Foundation
                </h3>
                <div className="text-gray-300 text-sm leading-relaxed">
                  <LessonTextRenderer text={selectedTopic.concept} />
                </div>
              </div>

              {/* Formulas List */}
              {selectedTopic.formulas && selectedTopic.formulas.length > 0 && (
                <div className="space-y-4 bg-gray-950/40 p-6 rounded-2xl border border-gray-850 shadow-sm">
                  <h3 className="text-gray-100 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4.5 h-4.5 text-emerald-450" /> 2. Core Cheat Formulas
                  </h3>
                  <div className="grid grid-cols-1 gap-3">
                    {selectedTopic.formulas.map((form, idx) => (
                      <div key={idx} className="bg-gray-950 border border-gray-850 p-3.5 rounded-xl flex justify-between items-center font-mono text-xs hover:border-gray-800 transition">
                        <span className="text-gray-500">{form.name}:</span>
                        <span className="text-emerald-400 font-semibold text-right">
                          <Latex formula={form.formula} />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Shortcuts and Traps */}
            <div className="space-y-6">
              
              {/* Shortcut Block */}
              <div className="space-y-4 bg-violet-950/5 p-6 rounded-2xl border border-violet-900/30 border-l-4 border-l-violet-500 shadow-sm">
                <h3 className="text-violet-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                  <Zap className="w-4.5 h-4.5 text-violet-400 fill-violet-400/10" /> 3. 10-Second Calculation Shortcuts
                </h3>
                <div className="text-gray-200 text-sm leading-relaxed">
                  <LessonTextRenderer text={selectedTopic.shortcut} />
                </div>
              </div>

              {/* Common Traps Block */}
              <div className="space-y-4 bg-yellow-950/5 p-6 rounded-2xl border border-yellow-900/30 border-l-4 border-l-amber-500 shadow-sm">
                <h3 className="text-amber-500 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                  <TrendingUp className="w-4.5 h-4.5 text-amber-500" /> 4. Common Exam Traps & Pitfalls
                </h3>
                <div className="text-gray-200 text-sm leading-relaxed">
                  <LessonTextRenderer text={selectedTopic.trap} />
                </div>
              </div>

            </div>
          </div>

          {/* Solved Examples Section - Full Width at Bottom */}
          {selectedTopic.examples && selectedTopic.examples.length > 0 && (
            <div className="space-y-6 border-t border-gray-800/80 pt-8">
              <h3 className="text-gray-100 font-black text-sm uppercase tracking-wider">5. Step-by-Step Solved Examples</h3>
              
              <div className="space-y-5">
                {selectedTopic.examples.map((ex, idx) => (
                  <div key={idx} className="bg-gray-950/30 border border-gray-850 rounded-2xl p-6 space-y-4 hover:border-gray-800 transition">
                    <div className="flex items-center gap-2 text-violet-400 font-bold text-xs uppercase tracking-wider">
                      <span className="w-6 h-6 rounded-full bg-violet-950/40 border border-violet-850 flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </span>
                      Example Problem
                    </div>
                    
                    <div className="font-semibold text-sm text-gray-200 leading-relaxed pl-2">
                      <LessonTextRenderer text={ex.q} />
                    </div>
                    
                    <div className="text-xs text-gray-350 leading-relaxed pl-4 border-l-2 border-violet-800/40 bg-violet-950/5 py-4.5 pr-4 rounded-r-xl mt-3 space-y-2">
                      <span className="text-emerald-400 font-bold block text-[10px] uppercase tracking-wider">Solution Breakdown:</span>
                      <LessonTextRenderer text={ex.sol} />
                    </div>
                    
                    <div className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-2 pt-3 border-t border-gray-900/50 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-violet-500" /> Applied Shortcut Method: <span className="text-gray-300 font-black">{ex.shortcutUsed}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    );
  }

  // Helper to choose a category icon
  const getCategoryIcon = (catId) => {
    switch (catId) {
      case 'quant':
        return <Brain className="w-4 h-4 text-violet-400" />;
      case 'logical':
        return <TrendingUp className="w-4 h-4 text-emerald-400" />;
      case 'verbal':
        return <BookOpen className="w-4 h-4 text-sky-400" />;
      default:
        return <BookOpen className="w-4 h-4 text-violet-400" />;
    }
  };

  return (
    <div className="space-y-8">
      <div className="max-w-2xl">
        <h2 className="text-2xl font-black text-gray-100 tracking-tight">Study & Concept Guides</h2>
        <p className="text-gray-400 text-xs mt-1.5 leading-relaxed">
          Master placement exam syllabus lessons step-by-step. Select a topic to explore formulas, practice rules, and speed calculation shortcuts.
        </p>
      </div>

      <div className="space-y-8">
        {lessonsData.map(category => (
          <div key={category.id} className="space-y-4">
            <h3 className="text-[11px] font-black text-gray-500 uppercase tracking-widest border-b border-gray-850 pb-2 flex items-center gap-2">
              {getCategoryIcon(category.id)}
              {category.title}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {category.topics.map(topic => {
                const count = getQuestionCount(topic.title);
                return (
                  <div
                    key={topic.id}
                    onClick={() => setSelectedTopic({
                      ...topic,
                      categoryId: category.id,
                      categoryName: category.title
                    })}
                    className="glass-panel glass-panel-hover border-gray-800 hover:border-violet-500/40 rounded-2xl p-5 flex items-center justify-between cursor-pointer transition duration-300 hover:scale-[1.02] shadow-sm"
                  >
                    <div className="space-y-1.5 pr-2">
                      <h4 className="text-gray-200 font-bold text-sm leading-snug group-hover:text-violet-400 transition-colors">
                        {topic.title}
                      </h4>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[9px] bg-violet-950/40 border border-violet-850 text-violet-400 font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                          Shortcuts Ready
                        </span>
                        {count > 0 && (
                          <span className="text-[9px] text-gray-500 font-semibold">
                            • {count} Practice Questions
                          </span>
                        )}
                      </div>
                    </div>
                    <ChevronRight className="w-4.5 h-4.5 text-gray-500 hover:text-violet-400 transition" />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
