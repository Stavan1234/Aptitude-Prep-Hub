import { useState, useEffect, useRef, useCallback } from 'react';
import { HelpCircle, Zap, Timer, ArrowRight, RotateCcw, AlertTriangle, Book, Eye, EyeOff, Flame, Lock } from 'lucide-react';
import Latex, { LatexText, LessonTextRenderer } from './Latex';
import { 
  staticQuestions, 
  generatePercentageQuestion, 
  generateTimeWorkQuestion, 
  generateSpeedDistanceQuestion, 
  generateCodingQuestion,
  generateAlligationQuestion,
  generatePipesCisternsQuestion,
  generateBoatsStreamsQuestion,
  generateClocksQuestion,
  generateSeriesQuestion,
  generateBloodRelationsQuestion,
  generateSeatingQuestion,
  generateParaJumbleQuestion,
  generateGrammarQuestion
} from '../data/questionsData';

// Topic Mapper to filter static questions & select dynamic generators
const topicMapping = {
  // Quantitative Aptitude
  'time-work': { name: 'Time & Work', gen: generateTimeWorkQuestion },
  'pipes-cisterns': { name: 'Pipes & Cisterns', gen: generatePipesCisternsQuestion },
  'speed-distance': { name: 'Speed & Distance', gen: generateSpeedDistanceQuestion },
  'boats-streams': { name: 'Boats & Streams', gen: generateBoatsStreamsQuestion },
  'percentages': { name: 'Percentages', gen: generatePercentageQuestion },
  'alligations': { name: 'Mixtures & Alligations', gen: generateAlligationQuestion },
  'simple-interest': { name: 'Simple Interest', gen: null },
  'compound-interest': { name: 'Compound Interest', gen: null },
  'number-system': { name: 'Number System', gen: null },
  'ratio-proportion': { name: 'Ratio & Proportion', gen: null },
  'age-problems': { name: 'Age Problems', gen: null },
  'permutations': { name: 'Permutations & Combinations', gen: null },
  'probability': { name: 'Probability', gen: null },
  'averages': { name: 'Averages', gen: null },
  'profit-loss': { name: 'Profit & Loss', gen: null },
  // Logical Reasoning
  'series': { name: 'Series', gen: generateSeriesQuestion },
  'blood-relations': { name: 'Blood Relations', gen: generateBloodRelationsQuestion },
  'coding-decoding': { name: 'Coding-Decoding', gen: generateCodingQuestion },
  'seating': { name: 'Seating Arrangements', gen: generateSeatingQuestion },
  'directions': { name: 'Directions', gen: null },
  'venn-diagrams': { name: 'Venn Diagrams', gen: null },
  'syllogisms': { name: 'Syllogisms', gen: null },
  'water-mirror': { name: 'Water & Mirror Images', gen: null },
  // Verbal Ability
  'para-jumbles': { name: 'Para Jumbles', gen: generateParaJumbleQuestion },
  'grammar-hacks': { name: 'Error Spotting & Grammar Hacks', gen: generateGrammarQuestion }
};

export default function PracticeSession({ 
  onAnswerSubmitted, 
  streakInfo, 
  isFocusMode, 
  onFocusModeToggle,
  topicFilter = 'all',
  onTopicFilterChange
}) {
  const [mode, setMode] = useState('exam'); 
  const [questions, setQuestions] = useState(() => {
    if (topicFilter !== 'all') {
      const matchedName = topicMapping[topicFilter]?.name;
      const filtered = staticQuestions.filter(q => q.subtopic === matchedName);
      if (filtered.length > 0) return filtered;
      if (topicMapping[topicFilter]?.gen) return [topicMapping[topicFilter].gen()];
    }
    return staticQuestions;
  });
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showTrick, setShowTrick] = useState(false);
  const [showFormulaDock, setShowFormulaDock] = useState(false);
  const [shakeCard, setShakeCard] = useState(false);
  
  // Syllabus Exam tracking states
  const [examAnswers, setExamAnswers] = useState([]);
  const [examFinished, setExamFinished] = useState(false);
  
  // Timer State
  const [timeLeft, setTimeLeft] = useState(45);
  const [timerActive, setTimerActive] = useState(true);
  const timerRef = useRef(null);

  const currentQuestion = questions[currentIdx] || questions[0] || staticQuestions[0];

  const resetQuestionState = () => {
    setSelectedOpt(null);
    setIsAnswered(false);
    setShowHint(false);
    setShowTrick(false);
    setShakeCard(false);
    setTimeLeft(45);
    setTimerActive(true);
  };

  const handleSubmitAnswer = useCallback((optIdx) => {
    if (isAnswered) return;
    
    setSelectedOpt(optIdx);
    setIsAnswered(true);
    setTimerActive(false);

    const isCorrect = optIdx === currentQuestion.ans;

    if (!isCorrect) {
      setShakeCard(true);
      setTimeout(() => setShakeCard(false), 500);
      setShowTrick(true); 
    }

    // Save answer details if in exam mode
    if (mode === 'exam') {
      setExamAnswers(prev => [...prev, {
        questionId: currentQuestion.id || currentIdx,
        questionText: currentQuestion.q,
        selectedOpt: optIdx,
        correctAns: currentQuestion.ans,
        options: currentQuestion.opts,
        isCorrect,
        timeTaken: 45 - timeLeft
      }]);
    }

    onAnswerSubmitted({
      isCorrect,
      timeTaken: 45 - timeLeft,
      underTimeLimit: timeLeft > 0,
      topic: currentQuestion.topic
    });
  }, [isAnswered, currentQuestion, timeLeft, onAnswerSubmitted, mode, currentIdx]);



  // Formula Cheat Sheet Data Docks (LaTeX format)
  const formulaCheatSheet = {
    quant: [
      { topic: 'Time & Work', formula: '\\text{Work} = \\text{LCM}(D_A, D_B)' },
      { topic: 'Pipes & Cisterns', formula: '\\text{Net Rate} = \\sum E_{\\text{in}} - \\sum E_{\\text{out}}' },
      { topic: 'Speed & Distance', formula: 'd = s \\cdot t' },
      { topic: 'Average Speed', formula: 's_{\\text{avg}} = \\frac{2 s_1 s_2}{s_1 + s_2}' },
      { topic: 'Boats & Streams', formula: 'U = \\frac{D + U_p}{2} \\mid V = \\frac{D - U_p}{2}' },
      { topic: 'Percentages', formula: '\\text{Net \\%} = A + B + \\frac{AB}{100}' },
      { topic: 'Mixtures & Alligations', formula: '\\frac{Q_C}{Q_D} = \\frac{D - M}{M - C}' }
    ],
    logical: [
      { topic: 'Clocks', formula: '\\theta = \\left|30H - \\frac{11}{2}M\\right|' },
      { topic: 'Calendars', formula: '\\text{Century Yr} \\div 400 \\mid \\text{Ord Yr} = 1 \\text{ Odd Day}' },
      { topic: 'Coding-Decoding', formula: 'P_{\\text{start}} + P_{\\text{end}} = 27' },
      { topic: 'Seating Arrangements', formula: '\\text{Left} = \\text{Clockwise} \\mid \\text{Right} = \\text{Anti-Clockwise}' },
      { topic: 'Direction Sense', formula: 'd = \\sqrt{x^2 + y^2}' }
    ],
    verbal: [
      { topic: 'Grammar', formula: '\\text{Each/Neither/Either} \\implies V_{\\text{singular}}' },
      { topic: 'Quantifiers', formula: '\\text{Fewer } (\\mathbb{N}_C) \\iff \\text{Less } (\\mathbb{R}_U)' }
    ]
  };

  const loadDynamicQuestion = () => {
    let newQ;
    const activeGen = topicMapping[topicFilter]?.gen;
    if (topicFilter !== 'all') {
      if (activeGen) {
        newQ = activeGen();
      } else {
        const matchedName = topicMapping[topicFilter]?.name;
        const filtered = staticQuestions.filter(q => q.subtopic === matchedName);
        if (filtered.length > 0) {
          const randomQ = filtered[Math.floor(Math.random() * filtered.length)];
          newQ = { ...randomQ, id: `${randomQ.id}-dyn-${Date.now()}` };
        } else {
          const generators = [
            generatePercentageQuestion,
            generateTimeWorkQuestion,
            generateSpeedDistanceQuestion,
            generateCodingQuestion,
            generateAlligationQuestion,
            generatePipesCisternsQuestion,
            generateBoatsStreamsQuestion,
            generateClocksQuestion,
            generateSeriesQuestion,
            generateBloodRelationsQuestion,
            generateSeatingQuestion,
            generateParaJumbleQuestion,
            generateGrammarQuestion
          ];
          const randomGen = generators[Math.floor(Math.random() * generators.length)];
          newQ = randomGen();
        }
      }
    } else {
      const generators = [
        generatePercentageQuestion,
        generateTimeWorkQuestion,
        generateSpeedDistanceQuestion,
        generateCodingQuestion,
        generateAlligationQuestion,
        generatePipesCisternsQuestion,
        generateBoatsStreamsQuestion,
        generateClocksQuestion,
        generateSeriesQuestion,
        generateBloodRelationsQuestion,
        generateSeatingQuestion,
        generateParaJumbleQuestion,
        generateGrammarQuestion
      ];
      const randomGen = generators[Math.floor(Math.random() * generators.length)];
      newQ = randomGen();
    }
    setQuestions([newQ]);
    setCurrentIdx(0);
    resetQuestionState();
  };

  // Timer loop
  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerRef.current = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      setTimeout(() => {
        handleSubmitAnswer(-1);
      }, 0);
    }
    return () => clearTimeout(timerRef.current);
  }, [timeLeft, timerActive, isAnswered, handleSubmitAnswer]);

  const handleNext = () => {
    if (mode === 'infinite') {
      loadDynamicQuestion();
    } else {
      if (currentIdx + 1 < questions.length) {
        setCurrentIdx(prev => prev + 1);
        resetQuestionState();
      } else {
        setExamFinished(true);
      }
    }
  };

  const handleResetExam = () => {
    const matchedName = topicMapping[topicFilter]?.name;
    const filtered = matchedName 
      ? staticQuestions.filter(q => q.subtopic === matchedName)
      : staticQuestions;
      
    setQuestions(filtered.sort(() => Math.random() - 0.5));
    setCurrentIdx(0);
    setExamAnswers([]);
    setExamFinished(false);
    resetQuestionState();
  };

  const handleModeSwitch = (newMode) => {
    setMode(newMode);
    setExamAnswers([]);
    setExamFinished(false);
    if (newMode === 'infinite') {
      loadDynamicQuestion();
    } else {
      handleResetExam();
    }
  };

  const getTimerColorClass = () => {
    if (timeLeft > 30) return 'text-emerald-400 border-emerald-500/30';
    if (timeLeft > 15) return 'text-yellow-400 border-yellow-500/30';
    return 'text-red-500 border-red-500/30 animate-pulse';
  };

  return (
    <div className="space-y-6">
      
      {/* Practice Header & Focus Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        
        <div className="flex flex-wrap items-center gap-3">
          {/* Practice Mode Tabs */}
          <div className="flex bg-gray-950 p-1.5 border border-gray-800 rounded-xl w-full sm:w-auto sm:min-w-[280px]">
            <button
              onClick={() => handleModeSwitch('exam')}
              className={`flex-1 sm:flex-initial px-4 py-2 font-semibold text-xs rounded-lg transition-all ${
                mode === 'exam' 
                  ? 'bg-violet-600 text-white shadow shadow-violet-500/10' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Syllabus Exam
            </button>
            <button
              onClick={() => handleModeSwitch('infinite')}
              className={`flex-1 sm:flex-initial px-4 py-2 font-semibold text-xs rounded-lg transition-all ${
                mode === 'infinite' 
                  ? 'bg-violet-600 text-white shadow shadow-violet-500/10' 
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              Infinite Speed Practice
            </button>
          </div>

          {/* Topic Dropdown Filter Selector */}
          {!isFocusMode && (
            <select
              value={topicFilter}
              onChange={(e) => onTopicFilterChange(e.target.value)}
              className="bg-gray-950 border border-gray-850 hover:border-violet-500/40 text-gray-200 px-4 py-2.5 rounded-xl text-xs font-semibold focus:outline-none focus:border-violet-500/60 transition"
            >
              <option value="all">All Topics (Full Syllabus)</option>
              {Object.keys(topicMapping).map(key => (
                <option key={key} value={key}>{topicMapping[key].name}</option>
              ))}
            </select>
          )}
        </div>

        {/* Distraction Buster Toggle */}
        <button
          onClick={() => onFocusModeToggle(!isFocusMode)}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl border text-xs font-bold transition duration-200 ${
            isFocusMode 
              ? 'bg-red-950/20 text-red-400 border-red-900/60 shadow shadow-red-500/5' 
              : 'border-gray-800 text-gray-400 hover:text-gray-200 hover:bg-gray-900/30'
          }`}
        >
          {isFocusMode ? (
            <>
              <EyeOff className="w-4 h-4" /> Focus Mode Active
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" /> Enable Focus Mode
            </>
          )}
        </button>
      </div>

      {/* Active Filter Strip */}
      {topicFilter !== 'all' && (
        <div className="bg-violet-950/20 border border-violet-900/40 px-4 py-3 rounded-xl flex items-center justify-between text-xs text-violet-300">
          <span>
            Filtering practice challenges to: <strong>{topicMapping[topicFilter]?.name || topicFilter}</strong>
          </span>
          <button 
            onClick={() => onTopicFilterChange('all')}
            className="bg-violet-950/50 hover:bg-violet-900/40 border border-violet-850 px-2.5 py-1 rounded text-violet-400 hover:text-violet-200 font-bold uppercase text-[9px] transition"
          >
            Clear Filter
          </button>
        </div>
      )}

      {examFinished ? (
        <ExamReportCard 
          examAnswers={examAnswers} 
          onRetake={handleResetExam} 
          onContinueDrills={() => handleModeSwitch('infinite')} 
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left side: Question Card & Clues */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Question Card Panel */}
          <div className={`glass-panel border-gray-800 rounded-2xl p-6 relative overflow-hidden transition-all duration-300 ${shakeCard ? 'animate-shake border-red-500/40' : ''}`}>

            
            {/* Visualizer Background Grid for Focus Mode */}
            {isFocusMode && (
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gray-950 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${
                    timeLeft > 30 ? 'bg-emerald-500' : timeLeft > 15 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${(timeLeft / 45) * 100}%` }}
                />
              </div>
            )}

            {/* Question Metadata */}
            <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <div className="flex gap-2">
                <span className="bg-violet-950/40 text-violet-400 border border-violet-800/40 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded">
                  {currentQuestion.subtopic}
                </span>
                <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded border ${
                  currentQuestion.diff === 'easy' ? 'bg-emerald-950/20 text-emerald-400 border-emerald-800/30' :
                  currentQuestion.diff === 'medium' ? 'bg-yellow-950/20 text-yellow-400 border-yellow-800/30' :
                  'bg-red-950/20 text-red-400 border-red-800/30'
                }`}>
                  {currentQuestion.diff}
                </span>
                {!isFocusMode && (
                  <span className="bg-amber-950/20 text-amber-500 border border-amber-800/30 text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" /> Trap Alerts Active
                  </span>
                )}
              </div>
              
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-semibold font-mono ${getTimerColorClass()}`}>
                <Timer className="w-4 h-4" />
                <span>{timeLeft}s</span>
              </div>
            </div>

            {/* Question Text with Trap Highlights */}
            <div className="mb-6">
              <div className="text-gray-150 font-medium text-base md:text-lg leading-relaxed">
                <LessonTextRenderer text={currentQuestion.q} highlight={true} />
              </div>
            </div>

            {/* Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
              {currentQuestion.opts.map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const isCorrect = idx === currentQuestion.ans;
                
                let btnClass = 'w-full text-left p-4 rounded-xl border font-medium text-sm transition-all duration-200 glass-panel ';
                if (!isAnswered) {
                  btnClass += 'border-gray-800 text-gray-300 hover:border-violet-500/60 hover:bg-violet-950/10 hover:text-violet-300';
                } else {
                  if (isCorrect) {
                    btnClass += 'bg-emerald-950/40 border-emerald-500 text-emerald-300 shadow shadow-emerald-500/10 animate-correct-btn';
                  } else if (isSelected) {
                    btnClass += 'bg-red-950/40 border-red-500 text-red-300 shadow shadow-red-500/10 animate-incorrect-btn';
                  } else {
                    btnClass += 'border-gray-850 text-gray-500 opacity-50 cursor-not-allowed';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleSubmitAnswer(idx)}
                    disabled={isAnswered}
                    className={btnClass}
                  >
                    <span className="inline-block mr-2 font-mono text-violet-400 bg-gray-950/80 px-2 py-0.5 rounded text-[11px]">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <LatexText text={opt} />
                  </button>
                );
              })}
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-800/60">
              <div className="flex gap-2">
                <button
                  onClick={() => { setShowHint(!showHint); setShowFormulaDock(false); }}
                  className="flex items-center gap-1.5 px-4 py-2 border border-gray-800 text-gray-400 hover:text-gray-200 hover:bg-gray-900 rounded-lg text-xs font-semibold transition"
                >
                  <HelpCircle className="w-4.5 h-4.5" /> Clue Hint
                </button>
                <button
                  onClick={() => { if (isAnswered) { setShowTrick(!showTrick); setShowFormulaDock(false); } }}
                  disabled={!isAnswered}
                  className={`flex items-center gap-1.5 px-4 py-2 border rounded-lg text-xs font-semibold transition ${
                    !isAnswered
                      ? 'opacity-40 cursor-not-allowed border-gray-850 text-gray-500 bg-gray-900/10'
                      : 'border-violet-900/60 bg-violet-950/10 text-violet-400 hover:bg-violet-950/20 hover:text-violet-300'
                  }`}
                >
                  {isAnswered ? (
                    <Zap className="w-4.5 h-4.5" />
                  ) : (
                    <Lock className="w-4.5 h-4.5" />
                  )}
                  Speed Shortcut
                </button>
                {!isFocusMode && (
                  <button
                    onClick={() => { setShowFormulaDock(!showFormulaDock); setShowHint(false); setShowTrick(false); }}
                    className="flex items-center gap-1.5 px-4 py-2 border border-gray-850 bg-gray-950/40 text-gray-400 hover:text-gray-200 hover:bg-gray-900 rounded-lg text-xs font-semibold transition"
                  >
                    <Book className="w-4.5 h-4.5" /> Formula Dock
                  </button>
                )}
              </div>

              {isAnswered && (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-bold px-6 py-2.5 rounded-lg text-xs transition duration-200 hover:scale-[1.03] hover:shadow-lg shadow-violet-500/10"
                >
                  Next Challenge <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Clue Hint Box */}
          {showHint && (
            <div className="bg-gray-950/50 border-l-2 border-yellow-500 text-gray-300 p-4 rounded-r-xl text-sm leading-relaxed animate-pulse-glow">
              <div className="flex items-center gap-1.5 text-yellow-400 font-bold text-xs mb-1 uppercase tracking-wider">
                <HelpCircle className="w-4 h-4" /> Conceptual Clue
              </div>
              <LessonTextRenderer text={currentQuestion.hint} />
            </div>
          )}

          {/* Speed Shortcut Box */}
          {showTrick && (
            <div className="bg-violet-950/20 border-l-2 border-violet-500 text-gray-200 p-4 rounded-r-xl text-sm leading-relaxed shadow shadow-violet-500/5 animate-pulse-glow">
              <div className="flex items-center gap-1.5 text-violet-400 font-bold text-xs mb-1 uppercase tracking-wider">
                <Zap className="w-4 h-4" /> 10-Second Calculation Hack
              </div>
              <div className="font-mono text-xs bg-gray-950/60 p-3 rounded border border-violet-900/20 text-violet-300 my-2 select-all whitespace-pre-wrap">
                <LessonTextRenderer text={currentQuestion.trick} />
              </div>
              <p className="text-[11px] text-gray-500 mt-2">
                *Study this shortcut. Speed calculations rely on identifying common ratios to skip tedious algebraic expansions.*
              </p>
            </div>
          )}

          {/* Formula Dock Drawer Overlay */}
          {showFormulaDock && (
            <div className="bg-gray-950 border border-gray-850 p-5 rounded-xl space-y-3 shadow-2xl animate-pulse-glow">
              <div className="flex justify-between items-center border-b border-gray-850 pb-2">
                <h4 className="text-xs font-bold text-gray-300 uppercase tracking-widest flex items-center gap-1.5">
                  <Book className="w-4 h-4 text-violet-400" /> Active Topic Formula Sheet
                </h4>
                <button 
                  onClick={() => setShowFormulaDock(false)} 
                  className="text-gray-500 hover:text-gray-300 text-xs font-bold"
                >
                  Close
                </button>
              </div>
              <div className="max-h-60 overflow-y-auto space-y-2">
                {(formulaCheatSheet[currentQuestion.topic] || []).map((sheet, idx) => (
                  <div key={idx} className="p-2.5 bg-gray-900/50 rounded border border-gray-850 flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-1.5">
                    <span className="text-xs text-gray-400 font-semibold">{sheet.topic}</span>
                    <span className="text-green-400 font-bold">
                      <Latex formula={sheet.formula} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right side: Practice Streaks & Mode Guidelines (hidden in focus mode to prevent distractions) */}
        <div className={`space-y-6 ${isFocusMode ? 'hidden' : 'block'}`}>
          
          {/* Practice Stats Panel */}
          <div className="glass-panel border-gray-800 rounded-2xl p-5 space-y-4">
            <h4 className="text-sm font-bold text-gray-300 uppercase tracking-widest border-b border-gray-800 pb-2">
              Practice Center
            </h4>
            
            <div className="flex justify-between items-center bg-gray-950/60 p-3.5 border border-gray-850 rounded-xl">
              <div>
                <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Solving Streak</div>
                <div className="text-xl font-bold text-gray-100 glow-text">{streakInfo.currentStreak} Correct</div>
              </div>
              <Flame className={`w-8 h-8 ${streakInfo.currentStreak > 0 ? 'text-yellow-500 fill-yellow-500/10' : 'text-gray-700'}`} />
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-gray-950/30 border border-gray-850 p-3 rounded-xl">
                <div className="text-[10px] uppercase font-bold text-gray-500">Total Solved</div>
                <div className="text-lg font-bold text-gray-200 mt-1">{streakInfo.totalSolved}</div>
              </div>
              <div className="bg-gray-950/30 border border-gray-850 p-3 rounded-xl">
                <div className="text-[10px] uppercase font-bold text-gray-500">Best Streak</div>
                <div className="text-lg font-bold text-gray-200 mt-1">{streakInfo.bestStreak}</div>
              </div>
            </div>

            {mode === 'exam' && (
              <div className="pt-2">
                <div className="flex justify-between text-xs text-gray-400 mb-1.5 font-medium">
                  <span>Exam progress:</span>
                  <span>{currentIdx + 1} / {questions.length} questions</span>
                </div>
                <div className="h-1.5 bg-gray-950 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-violet-600 transition-all duration-300"
                    style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                  />
                </div>
                
                <button
                  onClick={handleResetExam}
                  className="w-full flex items-center justify-center gap-1.5 mt-4 py-2 border border-gray-800 text-[11px] text-gray-500 hover:text-gray-300 hover:bg-gray-950 rounded-lg transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart Exam Pool
                </button>
              </div>
            )}
          </div>

          {/* Guided Advice Box */}
          <div className="glass-panel border-gray-800 rounded-2xl p-5 space-y-3">
            <h5 className="text-xs font-bold text-violet-400 uppercase tracking-widest flex items-center gap-1.5">
              <Zap className="w-4 h-4 fill-violet-500/20" /> Rule of 45 Seconds
            </h5>
            <div className="text-gray-400 text-xs">
              <LessonTextRenderer text={`In competitive placement tests, you only have **45 to 60 seconds** per question.
- If you can't solve it in 30 seconds, read the **Clue Hint**.
- If you get it wrong, study the **Speed Shortcut** immediately.
- Infinite mode serves randomized variables. Memorizing text won't work—you must learn the mathematical shortcut ratio.`} />
            </div>
          </div>

        </div>
      </div>
      )}

    </div>
  );
}

// Syllabus Exam Completed Performance Report Component
function ExamReportCard({ examAnswers, onRetake, onContinueDrills }) {
  const totalQuestions = examAnswers.length;
  const correctAnswers = examAnswers.filter(a => a.isCorrect).length;
  const accuracy = totalQuestions > 0 ? Math.round((correctAnswers / totalQuestions) * 100) : 0;
  const totalTime = examAnswers.reduce((acc, a) => acc + a.timeTaken, 0);

  const getFeedback = () => {
    if (accuracy >= 85) return { text: "🏆 Exceptional Performance! You've mastered the syllabus and are fully recruitment-ready.", color: "text-green-400" };
    if (accuracy >= 65) return { text: "👍 Solid Work! You have good foundations, but study the shortcuts to boost speed.", color: "text-yellow-400" };
    return { text: "⚠️ Needs Review. Make sure to read the study syllabus and formulas before retaking.", color: "text-red-400" };
  };
  
  const feedback = getFeedback();

  return (
    <div className="glass-panel border-gray-800 rounded-2xl p-6 md:p-8 space-y-6 max-w-3xl mx-auto w-full">
      <div className="border-b border-gray-800 pb-5 text-center">
        <span className="text-[10px] bg-violet-950/60 border border-violet-850 text-violet-400 font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          Syllabus Exam Results
        </span>
        <h2 className="text-2xl md:text-3xl font-black text-gray-100 mt-3">Exam Performance Report</h2>
        <p className={`text-sm mt-2 font-medium ${feedback.color}`}>{feedback.text}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gray-950/60 border border-gray-850 p-5 rounded-xl text-center">
          <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Overall Score</div>
          <div className="text-3xl font-black text-gray-100 mt-1">{correctAnswers} <span className="text-lg text-gray-500">/ {totalQuestions}</span></div>
        </div>
        <div className="bg-gray-950/60 border border-gray-850 p-5 rounded-xl text-center">
          <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Accuracy</div>
          <div className={`text-3xl font-black mt-1 ${accuracy >= 80 ? 'text-green-400' : accuracy >= 60 ? 'text-yellow-400' : 'text-red-400'}`}>{accuracy}%</div>
        </div>
        <div className="bg-gray-950/60 border border-gray-850 p-5 rounded-xl text-center">
          <div className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">Total Time Taken</div>
          <div className="text-3xl font-black text-blue-400 mt-1">{totalTime}s</div>
        </div>
      </div>

      <div className="space-y-2 bg-gray-950/20 border border-gray-850 p-5 rounded-xl">
        <div className="flex justify-between text-xs font-bold text-gray-400">
          <span>Performance Target (80% Mastery)</span>
          <span>{accuracy}% Complete</span>
        </div>
        <div className="h-3 bg-gray-950 rounded-full overflow-hidden border border-gray-900">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${accuracy >= 80 ? 'bg-green-400' : accuracy >= 60 ? 'bg-yellow-400' : 'bg-red-400'}`}
            style={{ width: `${accuracy}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-800 pb-2">
          Question-by-Question Review
        </h4>
        <div className="space-y-3.5 max-h-72 overflow-y-auto pr-2">
          {examAnswers.map((ans, idx) => (
            <div key={idx} className="bg-gray-950/40 border border-gray-850 rounded-xl p-4 space-y-2">
              <div className="flex justify-between items-start gap-3">
                <span className="text-xs font-bold font-mono text-gray-500">Q{idx + 1}.</span>
                <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded border border-gray-850 tracking-wider" style={{
                  backgroundColor: ans.isCorrect ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: ans.isCorrect ? '#34d399' : '#f87171',
                  borderColor: ans.isCorrect ? 'rgba(52, 211, 153, 0.2)' : 'rgba(248, 113, 113, 0.2)'
                }}>
                  {ans.isCorrect ? 'Correct' : ans.selectedOpt === -1 ? 'Timeout' : 'Incorrect'}
                </span>
              </div>
              
              <div className="text-sm text-gray-200 font-medium">
                <LessonTextRenderer text={ans.questionText} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                <div className="p-2 rounded bg-gray-950 border border-gray-900 text-gray-400">
                  <span className="text-gray-500 font-bold mr-1">Your Selection:</span>
                  <span className={ans.isCorrect ? 'text-green-400' : 'text-red-400'}>
                    {ans.selectedOpt === -1 ? 'None (Timed Out)' : ans.options[ans.selectedOpt]}
                  </span>
                </div>
                <div className="p-2 rounded bg-gray-950 border border-gray-900 text-gray-400">
                  <span className="text-gray-500 font-bold mr-1">Correct Answer:</span>
                  <span className="text-green-400 font-semibold">{ans.options[ans.correctAns]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-800/60 justify-between">
        <button
          onClick={onRetake}
          className="bg-gray-850 hover:bg-gray-800 text-gray-200 border border-gray-750 hover:border-gray-750 px-6 py-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5"
        >
          <RotateCcw className="w-4 h-4" /> Retake Exam Pool
        </button>

        <button
          onClick={onContinueDrills}
          className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-bold px-8 py-3 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
        >
          Practice Speed Drills (Infinite Mode) <Zap className="w-4 h-4 fill-white" />
        </button>
      </div>
    </div>
  );
}
