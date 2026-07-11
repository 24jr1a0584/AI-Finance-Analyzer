import React from 'react';
import { User, ShieldAlert, Award } from 'lucide-react';

export default function ProfileCard({ profile, savingsRate }) {
  const financialType = profile?.financial_type || 'Balanced Spender';
  const explanation = profile?.explanation || 
    `Your spending habits indicate that you are a ${financialType}. Keep balancing your expenses and savings to reach your goals faster.`;

  // Badges customization based on spending type
  let badgeColor = 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400';
  let badgeEmoji = '🟡';
  let badgeProgressColor = 'bg-gradient-to-r from-yellow-500 to-purple-600';
  
  if (financialType.toLowerCase().includes('saver')) {
    badgeColor = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
    badgeEmoji = '🟢';
    badgeProgressColor = 'bg-gradient-to-r from-emerald-500 to-teal-500';
  } else if (financialType.toLowerCase().includes('high')) {
    badgeColor = 'bg-rose-500/10 border-rose-500/20 text-rose-400';
    badgeEmoji = '🔴';
    badgeProgressColor = 'bg-gradient-to-r from-rose-500 to-red-600';
  }

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-sm font-bold text-white tracking-tight">Financial Profile</h3>
        
        {/* User avatar and type */}
        <div className="flex items-center gap-3.5 mt-5">
          <div className="h-10 w-10 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center text-purple-400">
            <User className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-gray-500 font-bold uppercase">Persona</span>
            <div className={`mt-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[10px] font-bold ${badgeColor}`}>
              <span>{badgeEmoji}</span>
              <span>{financialType}</span>
            </div>
          </div>
        </div>

        {/* AI Insight text */}
        <p className="text-xs text-gray-400 mt-5 font-light leading-relaxed">
          {explanation}
        </p>
      </div>

      {/* Progress Allocation info */}
      <div className="mt-5 border-t border-white/5 pt-5">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="text-gray-400 font-medium">Monthly Savings Progress</span>
          <span className="text-white font-bold">{savingsRate?.toFixed(1) || 27.4}%</span>
        </div>
        <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
          <div
            className={`h-full rounded-full transition-all duration-1000 ${badgeProgressColor}`}
            style={{ width: `${Math.min(100, Math.max(0, savingsRate || 27.4))}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
