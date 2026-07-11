import React from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, TrendingDown, Landmark, Wallet, Percent } from 'lucide-react';

export default function SummaryCards({ data }) {
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const summary = data?.summary || { income: 0, expense: 0, savings: 0 };
  const salary = data?.salary || { expense_percent: 0, savings_percent: 0 };

  const cards = [
    {
      title: 'Total Income',
      value: formatCurrency(summary.income),
      change: '+12.5%',
      subtext: 'from last month',
      isPositive: true,
      color: 'green',
      icon: Landmark
    },
    {
      title: 'Total Expense',
      value: formatCurrency(summary.expense),
      change: '+8.3%',
      subtext: 'from last month',
      isPositive: false, // Expenses went up, so styled red
      color: 'red',
      icon: Wallet
    },
    {
      title: 'Total Savings',
      value: formatCurrency(summary.savings),
      change: '+28.6%',
      subtext: 'from last month',
      isPositive: true,
      color: 'blue',
      icon: Landmark
    },
    {
      title: 'Savings Rate',
      value: `${salary.savings_percent?.toFixed(2)}%`,
      change: '+4.2%',
      subtext: 'from last month',
      isPositive: true,
      color: 'purple',
      icon: Percent
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {cards.map((card, index) => {
        const Icon = card.icon;
        
        // Colors mapping
        let colorClasses = '';
        let iconBg = '';
        let textChange = '';
        
        switch (card.color) {
          case 'green':
            colorClasses = 'border-emerald-500/10 hover:border-emerald-500/20';
            iconBg = 'bg-emerald-500/10 text-emerald-400';
            textChange = 'text-emerald-400';
            break;
          case 'red':
            colorClasses = 'border-rose-500/10 hover:border-rose-500/20';
            iconBg = 'bg-rose-500/10 text-rose-400';
            textChange = 'text-rose-400';
            break;
          case 'blue':
            colorClasses = 'border-blue-500/10 hover:border-blue-500/20';
            iconBg = 'bg-blue-500/10 text-blue-400';
            textChange = 'text-emerald-400';
            break;
          case 'purple':
            colorClasses = 'border-purple-500/10 hover:border-purple-500/20';
            iconBg = 'bg-purple-500/10 text-purple-400';
            textChange = 'text-emerald-400';
            break;
          default:
            colorClasses = 'border-white/5';
            iconBg = 'bg-white/5 text-white';
            textChange = 'text-gray-400';
        }

        return (
          <div
            key={index}
            className={`glass-panel p-5 rounded-2xl border ${colorClasses} glass-panel-hover`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">
                {card.title}
              </span>
              <div className={`h-8 w-8 rounded-xl ${iconBg} flex items-center justify-center`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
            </div>

            <div className="mt-4">
              <h3 className="text-xl font-bold text-white tracking-tight">
                {card.value}
              </h3>
              
              <div className="flex items-center gap-1.5 mt-2">
                <div className={`flex items-center gap-0.5 text-[10px] font-semibold ${textChange}`}>
                  {card.isPositive ? (
                    <ArrowUpRight className="h-3 w-3" />
                  ) : (
                    <ArrowUpRight className="h-3 w-3" /> // In the reference, even expense change shows up-right arrow, representing increase.
                  )}
                  <span>{card.change}</span>
                </div>
                <span className="text-[10px] text-gray-500 font-light">
                  {card.subtext}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
