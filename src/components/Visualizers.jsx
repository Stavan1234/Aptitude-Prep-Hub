import { useState, useEffect } from 'react';
import { Play, RotateCcw, Train, Compass, Zap } from 'lucide-react';
import { LessonTextRenderer } from './Latex';

export default function Visualizers({ initialTab = 'lcm' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [prevInitialTab, setPrevInitialTab] = useState(initialTab);

  if (initialTab !== prevInitialTab) {
    setPrevInitialTab(initialTab);
    setActiveTab(initialTab);
  }

  return (
    <div className="space-y-6">
      <div className="flex border-b border-gray-800">
        <button
          onClick={() => setActiveTab('lcm')}
          className={`px-6 py-3 font-semibold text-sm transition-all duration-200 border-b-2 flex items-center gap-2 ${
            activeTab === 'lcm'
              ? 'border-violet-500 text-violet-400 bg-violet-950/20'
              : 'border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-900/40'
          }`}
        >
          <Zap className="w-4 h-4" />
          LCM Work Simulator
        </button>
        <button
          onClick={() => setActiveTab('train')}
          className={`px-6 py-3 font-semibold text-sm transition-all duration-200 border-b-2 flex items-center gap-2 ${
            activeTab === 'train'
              ? 'border-violet-500 text-violet-400 bg-violet-950/20'
              : 'border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-900/40'
          }`}
        >
          <Train className="w-4 h-4" />
          Train Speed Simulator
        </button>
        <button
          onClick={() => setActiveTab('clock')}
          className={`px-6 py-3 font-semibold text-sm transition-all duration-200 border-b-2 flex items-center gap-2 ${
            activeTab === 'clock'
              ? 'border-violet-500 text-violet-400 bg-violet-950/20'
              : 'border-transparent text-gray-400 hover:text-gray-200 hover:bg-gray-900/40'
          }`}
        >
          <Compass className="w-4 h-4" />
          Clock Angle Simulator
        </button>
      </div>

      <div className="bg-gray-900/50 backdrop-blur-md border border-gray-800 rounded-2xl p-6">
        {activeTab === 'lcm' && <LcmSimulator />}
        {activeTab === 'train' && <TrainSimulator />}
        {activeTab === 'clock' && <ClockSimulator />}
      </div>
    </div>
  );
}

// 1. LCM Work Simulator Component
function LcmSimulator() {
  const [daysA, setDaysA] = useState(10);
  const [daysB, setDaysB] = useState(15);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentDay, setCurrentDay] = useState(0);

  // Calculate GCD & LCM on the fly to avoid cascading state updates
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const lcm = (daysA * daysB) / gcd(daysA, daysB);
  const effA = lcm / daysA;
  const effB = lcm / daysB;

  const handleDaysAChange = (val) => {
    setDaysA(val);
    setIsPlaying(false);
    setProgress(0);
    setCurrentDay(0);
  };

  const handleDaysBChange = (val) => {
    setDaysB(val);
    setIsPlaying(false);
    setProgress(0);
    setCurrentDay(0);
  };

  // Combined calculations
  const totalEff = effA + effB;
  const daysTogether = (lcm / totalEff).toFixed(1);

  // Animation ticks
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          const next = prev + (totalEff / lcm) * 100;
          if (next >= 100) {
            setIsPlaying(false);
            setCurrentDay(parseFloat(daysTogether));
            return 100;
          }
          setCurrentDay(prevDay => Math.min(prevDay + 1, parseFloat(daysTogether)));
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, lcm, totalEff, daysTogether]);

  const handlePlay = () => {
    if (progress >= 100) {
      setProgress(0);
      setCurrentDay(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentDay(0);
  };

  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h3 className="text-xl font-bold text-gray-100 mb-2">Why LCM Method is a Cheat Code</h3>
        <div className="text-gray-400 text-sm">
          <LessonTextRenderer text={`Adding fractions like $1/10 + 1/15$ is slow and error-prone.
By finding the **LCM (30)**, we set the total work to **30 units**.
Now, Worker A does **3 units/day** and Worker B does **2 units/day**. Together they do **5 units/day**.
We solve with simple integers: $30 / 5 = 6$ days!`} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Sliders */}
        <div className="space-y-6 bg-gray-950/40 p-5 border border-gray-800/60 rounded-xl">
          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-blue-400">Worker A Days: {daysA} days</span>
              <span className="text-gray-500">A\'s speed: {effA.toFixed(1)} units/day</span>
            </div>
            <input
              type="range"
              min="2"
              max="30"
              value={daysA}
              onChange={e => handleDaysAChange(parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-emerald-400">Worker B Days: {daysB} days</span>
              <span className="text-gray-500">B\'s speed: {effB.toFixed(1)} units/day</span>
            </div>
            <input
              type="range"
              min="2"
              max="30"
              value={daysB}
              onChange={e => handleDaysBChange(parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          <div className="pt-2 border-t border-gray-850 flex justify-between text-sm font-semibold">
            <span className="text-gray-400">Total Work (LCM):</span>
            <span className="text-violet-400 text-lg font-bold">{lcm} Units</span>
          </div>

          <div className="flex justify-between text-sm font-semibold">
            <span className="text-gray-400">Combined Speed:</span>
            <span className="text-violet-400 text-lg font-bold">{totalEff} Units / day</span>
          </div>

          <div className="flex justify-between text-sm font-semibold">
            <span className="text-gray-400">Time to complete together:</span>
            <span className="text-green-400 text-lg font-bold">{daysTogether} Days</span>
          </div>
        </div>

        {/* Visualizer output */}
        <div className="flex flex-col items-center bg-gray-950/60 p-6 border border-gray-800 rounded-xl relative overflow-hidden">
          <h4 className="text-sm font-bold text-gray-300 mb-4 self-start">Visual Work Units Completed</h4>

          <div className="grid grid-cols-6 gap-2 w-full max-w-xs mb-6">
            {Array.from({ length: 30 }).map((_, idx) => {
              const activeCount = Math.round((progress / 100) * 30);
              const isActive = idx < activeCount;
              return (
                <div
                  key={idx}
                  className={`h-6 rounded border transition-all duration-300 ${
                    isActive 
                      ? 'bg-violet-600 border-violet-400 shadow-md shadow-violet-500/20' 
                      : 'bg-gray-850 border-gray-800'
                  }`}
                  title={`Work Progress: ${Math.round(((idx + 1) / 30) * lcm)} / ${lcm} units`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-6 w-full justify-between mt-auto">
            <div>
              <div className="text-2xl font-black text-gray-100">{Math.round(progress)}%</div>
              <div className="text-[11px] text-gray-500 uppercase tracking-widest">Day: {currentDay.toFixed(1)} / {daysTogether}</div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handlePlay}
                disabled={isPlaying}
                className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold p-3 rounded-lg flex items-center gap-2 text-xs transition"
              >
                <Play className="w-4 h-4 fill-white" /> Run
              </button>
              <button
                onClick={handleReset}
                className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold p-3 rounded-lg flex items-center transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 2. Train Crossing Simulator Component
function TrainSimulator() {
  const [crossType, setCrossType] = useState('pole'); // pole vs platform
  const [trainLen, setTrainLen] = useState(150); // meters
  const [platLen, setPlatLen] = useState(250); // meters
  const [speedKmh, setSpeedKmh] = useState(72); // km/h
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(200 - (150 * 0.5) - 50);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Speed in m/s
  const speedMs = speedKmh * 5 / 18;
  const totalDistance = crossType === 'pole' ? trainLen : (trainLen + platLen);
  const timeTaken = (totalDistance / speedMs).toFixed(2);

  const updateSimulation = (newTrain = trainLen) => {
    setIsPlaying(false);
    setElapsedTime(0);
    setPosition(200 - (newTrain * 0.5) - 50);
  };

  useEffect(() => {
    let animationFrame;
    if (!isPlaying) return;

    const totalTimeMs = timeTaken * 1000;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const pct = Math.min(elapsed / totalTimeMs, 1);
      
      const startX = 200 - (trainLen * 0.5) - 50; 
      const objectWidth = crossType === 'pole' ? 2 : (platLen * 0.5);
      const totalTravelDistance = (trainLen * 0.5) + objectWidth + 80; 
      
      const currentNoseX = startX + (pct * totalTravelDistance);
      setPosition(currentNoseX);
      setElapsedTime(pct * parseFloat(timeTaken));

      if (pct < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setIsPlaying(false);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying, trainLen, platLen, speedMs, timeTaken, crossType]);

  const handlePlay = () => {
    if (elapsedTime >= parseFloat(timeTaken)) {
      setPosition(200 - (trainLen * 0.5) - 50);
      setElapsedTime(0);
    }
    setIsPlaying(true);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setPosition(200 - (trainLen * 0.5) - 50);
    setElapsedTime(0);
  };

  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h3 className="text-xl font-bold text-gray-100 mb-2">Understanding Train Crossings</h3>
        <div className="text-gray-400 text-sm">
          <LessonTextRenderer text={`- **Crossing a Pole:** The train only needs to cross its own length ($${trainLen}\\text{m}$). Formula: $Time = \\text{Train Length} / \\text{Speed}$.
- **Crossing a Platform:** The train must travel its own length + the platform length ($${trainLen}\\text{m} + ${platLen}\\text{m} = ${trainLen + platLen}\\text{m}$). Formula: $Time = (\\text{Train} + \\text{Platform}) / \\text{Speed}$.`} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Sliders */}
        <div className="space-y-5 bg-gray-950/40 p-5 border border-gray-800/60 rounded-xl">
          <div className="flex gap-2">
            <button
              onClick={() => { setCrossType('pole'); updateSimulation(); }}
              className={`flex-1 py-2 rounded-lg font-bold text-xs transition ${
                crossType === 'pole' ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Cross Signal Pole
            </button>
            <button
              onClick={() => { setCrossType('platform'); updateSimulation(); }}
              className={`flex-1 py-2 rounded-lg font-bold text-xs transition ${
                crossType === 'platform' ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              Cross Platform
            </button>
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-blue-400">Train Length: {trainLen} m</span>
            </div>
            <input
              type="range"
              min="50"
              max="250"
              step="10"
              value={trainLen}
              onChange={e => { const val = parseInt(e.target.value); setTrainLen(val); updateSimulation(val); }}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          {crossType === 'platform' && (
            <div>
              <div className="flex justify-between text-sm font-semibold mb-2">
                <span className="text-emerald-400">Platform Length: {platLen} m</span>
              </div>
              <input
                type="range"
                min="50"
                max="400"
                step="10"
                value={platLen}
                onChange={e => { const val = parseInt(e.target.value); setPlatLen(val); updateSimulation(); }}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>
          )}

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-yellow-400">Train Speed: {speedKmh} km/h</span>
              <span className="text-gray-500">={speedMs.toFixed(1)} m/s</span>
            </div>
            <input
              type="range"
              min="18"
              max="126"
              step="9"
              value={speedKmh}
              onChange={e => { const val = parseInt(e.target.value); setSpeedKmh(val); updateSimulation(); }}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-yellow-500"
            />
          </div>

          <div className="pt-2 border-t border-gray-850 text-sm space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-gray-400">Total Distance:</span>
              <span className="text-gray-100">{totalDistance} meters</span>
            </div>
            <div className="flex justify-between font-semibold">
              <span className="text-gray-400">Time Taken:</span>
              <span className="text-green-400 text-lg font-bold">{timeTaken} seconds</span>
            </div>
          </div>
        </div>

        {/* Animation visualizer track */}
        <div className="flex flex-col items-center bg-gray-950/60 p-6 border border-gray-800 rounded-xl relative overflow-hidden h-64">
          <h4 className="text-sm font-bold text-gray-300 mb-4 self-start">Live Simulation</h4>

          <div className="w-full h-24 border-b border-dashed border-gray-700 relative mt-4">
            {/* The tracks line */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800" />
            
            {/* The Object (Pole / Platform) */}
            {crossType === 'pole' ? (
              <div 
                className="absolute bottom-0 bg-red-500 w-1 h-12 shadow shadow-red-500/80" 
                style={{ left: '200px' }}
              >
                <div className="w-2 h-2 rounded-full bg-red-400 absolute -top-2 -left-0.5" />
              </div>
            ) : (
              <div 
                className="absolute bottom-0 bg-emerald-950/60 border border-emerald-500/80 rounded-t h-8 shadow-md"
                style={{ 
                  left: '200px', 
                  width: `${platLen * 0.5}px` 
                }}
              >
                <div className="text-[10px] text-emerald-400 font-bold px-2 py-1 select-none">PLATFORM</div>
              </div>
            )}

            {/* The Train */}
            <div
              className="absolute bottom-1 bg-gradient-to-r from-blue-700 to-blue-400 rounded h-6 shadow shadow-blue-500/20 flex items-center justify-between"
              style={{
                left: `${position}px`,
                width: `${trainLen * 0.5}px`
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-300 ml-1 animate-pulse" />
              <span className="text-[9px] text-white font-bold select-none truncate px-1">TRAIN</span>
              <div className="w-1 h-3 bg-gray-900 mr-1" />
            </div>
          </div>

          <div className="flex items-center gap-6 w-full justify-between mt-auto">
            <div className="flex gap-2">
              <button
                onClick={handlePlay}
                disabled={isPlaying}
                className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white font-bold px-4 py-2 rounded-lg flex items-center gap-2 text-xs transition"
              >
                <Play className="w-4 h-4 fill-white" /> Start Run
              </button>
              <button
                onClick={handleReset}
                className="bg-gray-800 hover:bg-gray-700 text-gray-300 font-bold p-2.5 rounded-lg flex items-center transition"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

             <div className="text-right">
              <div className="text-[11px] text-gray-500 uppercase tracking-widest">Time Elapsed</div>
              <div className="text-xl font-black text-gray-100">{elapsedTime.toFixed(2)}s</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. Clock Angle Simulator Component
function ClockSimulator() {
  const [hour, setHour] = useState(3);
  const [minute, setMinute] = useState(40);

  // Hour hand angle = 30 * H + 0.5 * M
  // Minute hand angle = 6 * M
  const minuteAngle = minute * 6;
  const hourAngle = (hour % 12) * 30 + minute * 0.5;

  const rawDiff = Math.abs(hourAngle - minuteAngle);
  const angleBetween = rawDiff > 180 ? 360 - rawDiff : rawDiff;

  return (
    <div className="space-y-6">
      <div className="max-w-2xl">
        <h3 className="text-xl font-bold text-gray-100 mb-2">Clock Hands Angle Formula</h3>
        <div className="text-gray-400 text-sm">
          <LessonTextRenderer text={`The angle $\\theta$ between the hour and minute hands is calculated using the formula:
$\\theta = |30H - 5.5M|$
If the calculated angle exceeds $180^\\circ$, it represents the reflex angle. Subtract from $360^\\circ$ to get the interior angle.`} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        {/* Sliders Control Panel */}
        <div className="space-y-6 bg-gray-950/40 p-5 border border-gray-800/60 rounded-xl">
          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-blue-400">Hour Hand (H): {hour}</span>
              <span className="text-gray-500">Hour angle: {hourAngle.toFixed(1)}°</span>
            </div>
            <input
              type="range"
              min="1"
              max="12"
              step="1"
              value={hour}
              onChange={e => setHour(parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold mb-2">
              <span className="text-emerald-400">Minute Hand (M): {minute < 10 ? '0' + minute : minute}</span>
              <span className="text-gray-500">Minute angle: {minuteAngle.toFixed(1)}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="59"
              step="1"
              value={minute}
              onChange={e => setMinute(parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          <div className="pt-2 border-t border-gray-850 space-y-1">
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-gray-400">Formula Calculation:</span>
              <span className="text-gray-100 font-mono text-xs">|30({hour}) - 5.5({minute})|</span>
            </div>
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-gray-400">Raw Angle:</span>
              <span className="text-violet-400 text-lg font-bold">{rawDiff.toFixed(1)}°</span>
            </div>
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-gray-400">Interior Angle:</span>
              <span className="text-green-400 text-lg font-bold">{angleBetween.toFixed(1)}°</span>
            </div>
          </div>
        </div>

        {/* Visual Clock Face SVG */}
        <div className="flex flex-col items-center bg-gray-950/60 p-6 border border-gray-800 rounded-xl">
          <h4 className="text-sm font-bold text-gray-300 mb-4 self-start">Live Hands Simulation</h4>
          
          <div className="relative w-48 h-48 mb-4">
            <svg viewBox="0 0 200 200" className="w-full h-full">
              {/* Outer Face */}
              <circle cx="100" cy="100" r="90" fill="#080c18" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
              
              {/* Tick Marks & Hour Text */}
              {Array.from({ length: 12 }).map((_, i) => {
                const angleDeg = i * 30;
                const angleRad = (angleDeg * Math.PI) / 180;
                const x1 = 100 + 80 * Math.sin(angleRad);
                const y1 = 100 - 80 * Math.cos(angleRad);
                const x2 = 100 + 85 * Math.sin(angleRad);
                const y2 = 100 - 85 * Math.cos(angleRad);
                return (
                  <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                );
              })}

              {/* Hour Labels */}
              <text x="100" y="32" fill="rgba(255,255,255,0.6)" fontSize="12" fontWeight="bold" textAnchor="middle">12</text>
              <text x="172" y="104" fill="rgba(255,255,255,0.6)" fontSize="12" fontWeight="bold" textAnchor="middle">3</text>
              <text x="100" y="178" fill="rgba(255,255,255,0.6)" fontSize="12" fontWeight="bold" textAnchor="middle">6</text>
              <text x="28" y="104" fill="rgba(255,255,255,0.6)" fontSize="12" fontWeight="bold" textAnchor="middle">9</text>

              {/* Hands */}
              {/* Hour Hand */}
              <line 
                x1="100" 
                y1="100" 
                x2="100" 
                y2="55" 
                stroke="#f9fafb" 
                strokeWidth="5" 
                strokeLinecap="round"
                transform={`rotate(${hourAngle}, 100, 100)`}
              />
              
              {/* Minute Hand */}
              <line 
                x1="100" 
                y1="100" 
                x2="100" 
                y2="38" 
                stroke="#6366f1" 
                strokeWidth="3.5" 
                strokeLinecap="round"
                transform={`rotate(${minuteAngle}, 100, 100)`}
              />
              
              {/* Center Pin */}
              <circle cx="100" cy="100" r="6" fill="#6366f1" stroke="#f9fafb" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="text-center">
            <span className="text-[11px] text-gray-500 uppercase tracking-widest block">Hands Angle Difference</span>
            <div className="text-2xl font-black text-gray-100">{angleBetween.toFixed(1)}°</div>
          </div>
        </div>
      </div>
    </div>
  );
}
