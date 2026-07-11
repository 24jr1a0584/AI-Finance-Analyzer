import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChevronDown } from 'lucide-react';

export default function LineChart({ data }) {
  const trendData = data?.monthly_trend || [];
  
  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-950/90 border border-white/10 px-3.5 py-2 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-[10px] font-bold uppercase tracking-wider text-purple-400">
            {payload[0].payload.Month}
          </p>
          <p className="text-xs font-semibold text-white mt-1">
            Expense: {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  // Convert numbers to short scale for YAxis (e.g. 80K, 60K)
  const formatYAxis = (tickItem) => {
    if (tickItem >= 1000) {
      return `₹${(tickItem / 1000).toFixed(0)}K`;
    }
    return `₹${tickItem}`;
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[340px]">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-white tracking-tight">Monthly Expense Trend</h3>
        
        {/* Dropdown filter */}
        <div className="flex items-center gap-1 bg-slate-900/60 border border-white/5 px-2.5 py-1 rounded-lg cursor-pointer hover:border-white/10 hover:bg-slate-900 transition-all text-gray-400 hover:text-white">
          <span className="text-[10px] font-medium">This Year</span>
          <ChevronDown className="h-3 w-3" />
        </div>
      </div>

      {trendData.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-xs mt-4">
          <p>No monthly data available</p>
          <p className="text-[10px] text-gray-600 mt-1">Upload transactions to visualize trends</p>
        </div>
      ) : (
        <div className="flex-1 mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={trendData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.03)" vertical={false} />
              
              <XAxis 
                dataKey="Month" 
                stroke="#6b7280" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                dy={10}
              />
              
              <YAxis 
                stroke="#6b7280" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                tickFormatter={formatYAxis}
                dx={-10}
              />
              
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(124, 58, 237, 0.1)', strokeWidth: 1 }} />
              
              <Area 
                type="monotone" 
                dataKey="Amount" 
                stroke="url(#colorExpense)" 
                strokeWidth={2.5} 
                fillOpacity={1} 
                fill="url(#colorExpense)" 
                dot={{ stroke: '#7c3aed', strokeWidth: 2, r: 3, fill: '#0b1020' }}
                activeDot={{ r: 5, strokeWidth: 0, fill: '#ec4899' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
