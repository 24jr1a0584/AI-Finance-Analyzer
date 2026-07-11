import React from 'react';
import { Heart, Info, Rocket } from 'lucide-react';

export default function HealthScore({ score }) {
  const finalScore = score || 0;
  
  // Determine rating text and subtext
  let rating = 'Poor';
  let subtext = 'Your financial health needs attention. Try reducing expenses.';
  let colorClass = 'from-rose-500 to-orange-500';
  let textClass = 'text-rose-400';

  if (finalScore >= 90) {
    rating = 'Excellent';
    subtext = 'Outstanding financial discipline! You save aggressively.';
    colorClass = 'from-emerald-400 to-cyan-400';
    textClass = 'text-emerald-400';
  } else if (finalScore >= 80) {
    rating = 'Very Good';
    subtext = "You're doing great! Keep following your financial discipline.";
    colorClass = 'from-cyan-400 to-purple-500';
    textClass = 'text-cyan-400';
  } else if (finalScore >= 60) {
    rating = 'Good';
    subtext = 'Balanced financial profile. Try boosting savings further.';
    colorClass = 'from-yellow-400 to-purple-500';
    textClass = 'text-yellow-400';
  }

  // SVG dimensions
  const radius = 45;
  const circumference = 2 * Math.PI * radius; // ~282.74
  const strokeDashoffset = circumference - (finalScore / 100) * circumference;

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[340px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-gray-400">
          <span className="text-xs font-bold text-white tracking-tight">Financial Health Score</span>
          <Info className="h-3 w-3 cursor-pointer hover:text-white transition-colors" />
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center py-4">
        {/* Animated Circular Progress */}
        <div className="relative h-32 w-32 flex items-center justify-center">
          <svg className="h-full w-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="64"
              cy="64"
              r={radius}
              className="stroke-slate-900 fill-none"
              strokeWidth="7"
            />
            {/* Gradient definition */}
            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" /> {/* Cyan */}
                <stop offset="100%" stopColor="#8b5cf6" /> {/* Purple */}
              </linearGradient>
            </defs>
            {/* Foreground circle */}
            <circle
              cx="64"
              cy="64"
              r={radius}
              stroke="url(#scoreGradient)"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-1000 ease-out"
              style={{
                animation: 'progress 1s ease-out forwards',
              }}
            />
          </svg>

          {/* Value inside circle */}
          <div className="absolute flex flex-col items-center justify-center">
            <Heart className="h-4 w-4 text-purple-400 fill-purple-400/20" />
            <span className="text-2xl font-black text-white mt-1 leading-none">{finalScore}</span>
            <span className="text-[8px] text-gray-500 font-bold mt-1 uppercase">/ 100</span>
          </div>
        </div>

        {/* Rating text */}
        <div className="text-center mt-3">
          <h4 className={`text-sm font-bold tracking-tight ${textClass}`}>{rating}</h4>
        </div>
      </div>

      {/* Motivational message banner */}
      <div className="mt-auto bg-slate-950/40 border border-white/5 p-3 rounded-xl flex items-start gap-2.5">
        <div className="h-6 w-6 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
          <Rocket className="h-3.5 w-3.5" />
        </div>
        <p className="text-[10px] text-gray-400 font-light leading-normal">
          {subtext}
        </p>
      </div>
    </div>
  );
}
