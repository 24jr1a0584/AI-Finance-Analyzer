import React from 'react';
import { Sparkles, ArrowRight, Lightbulb, AlertTriangle, ShieldCheck, TrendingUp } from 'lucide-react';

export default function Recommendations({ data }) {
  const recommendations = data?.recommendations || [];

  // Map recommendation objects
  const getCardStyle = (type) => {
    switch (type) {
      case 'success':
        return {
          bg: 'bg-emerald-500/10 border-emerald-500/10 hover:border-emerald-500/20',
          iconColor: 'text-emerald-400',
          iconBg: 'bg-emerald-500/10',
          icon: TrendingUp
        };
      case 'warning':
        return {
          bg: 'bg-amber-500/10 border-amber-500/10 hover:border-amber-500/20',
          iconColor: 'text-amber-400',
          iconBg: 'bg-amber-500/10',
          icon: AlertTriangle
        };
      case 'info':
        return {
          bg: 'bg-blue-500/10 border-blue-500/10 hover:border-blue-500/20',
          iconColor: 'text-blue-400',
          iconBg: 'bg-blue-500/10',
          icon: Lightbulb
        };
      case 'purple':
        return {
          bg: 'bg-purple-500/10 border-purple-500/10 hover:border-purple-500/20',
          iconColor: 'text-purple-400',
          iconBg: 'bg-purple-500/10',
          icon: ShieldCheck
        };
      default:
        return {
          bg: 'bg-slate-900/60 border-white/5 hover:border-white/10',
          iconColor: 'text-purple-400',
          iconBg: 'bg-purple-500/10',
          icon: Sparkles
        };
    }
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-5">
        <Sparkles className="h-4.5 w-4.5 text-purple-400" />
        <h3 className="text-sm font-bold text-white tracking-tight">AI Recommendations</h3>
      </div>

      {recommendations.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-xs">
          <p>No recommendations available</p>
          <p className="text-[10px] text-gray-600 mt-1">Upload transactions to trigger AI advisor</p>
        </div>
      ) : (
        <div className="flex-1 space-y-3.5">
          {recommendations.map((rec, index) => {
            const style = getCardStyle(rec.type);
            const Icon = style.icon;
            
            return (
              <div
                key={index}
                className={`p-4 rounded-xl border flex gap-3 transition-all duration-300 hover:scale-[1.01] ${style.bg}`}
              >
                <div className={`h-7 w-7 rounded-lg ${style.iconBg} flex items-center justify-center shrink-0 ${style.iconColor}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-white uppercase tracking-wider">
                    {rec.title || 'AI Advisor'}
                  </h4>
                  <p className="text-xs text-gray-300 mt-1 font-light leading-relaxed">
                    {rec.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <button className="w-full mt-5 bg-slate-900/60 hover:bg-slate-900 border border-white/5 hover:border-purple-500/25 text-xs text-gray-400 hover:text-white font-medium py-2.5 px-4 rounded-xl flex items-center justify-center gap-1.5 transition-all duration-300">
        <span>View All Insights</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
