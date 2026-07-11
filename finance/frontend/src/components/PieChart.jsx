import React from 'react';
import { PieChart as RechartsPieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

export default function PieChart({ data }) {
  const categoryData = data?.category_summary || [];
  
  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Calculate total expense
  const totalExpense = categoryData.reduce((acc, curr) => acc + curr.expense, 0);

  // Curated premium HSL-tailored colors
  const COLORS = [
    '#7c3aed', // Purple (Food & Dining)
    '#ec4899', // Pink (Shopping)
    '#3b82f6', // Blue (Transportation)
    '#10b981', // Green (Bills & Utilities)
    '#f59e0b', // Yellow/Orange (Entertainment)
    '#6b7280', // Gray (Others)
    '#06b6d4', // Cyan
    '#f43f5e'  // Rose
  ];

  // Map backend category names to display labels if necessary
  const displayData = categoryData.map((item, idx) => ({
    name: item.category,
    value: item.expense,
    percentage: item.percentage || (totalExpense > 0 ? (item.expense / totalExpense * 100).toFixed(1) : 0),
    color: COLORS[idx % COLORS.length]
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-950/90 border border-white/10 px-3.5 py-2.5 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-xs font-semibold text-white flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: data.color }}></span>
            {data.name}
          </p>
          <p className="text-[11px] text-gray-400 mt-1">Amount: <span className="text-white font-medium">{formatCurrency(data.value)}</span></p>
          <p className="text-[11px] text-gray-400">Share: <span className="text-white font-medium">{data.percentage}%</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[340px]">
      <h3 className="text-sm font-bold text-white tracking-tight">Expenses by Category</h3>
      
      {displayData.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-500 text-xs">
          <p>No transaction data available</p>
          <p className="text-[10px] text-gray-600 mt-1">Upload a CSV to view category breakdown</p>
        </div>
      ) : (
        <>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 items-center gap-4 mt-2">
            {/* Chart */}
            <div className="h-44 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={displayData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {displayData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="rgba(11, 16, 32, 0.4)" strokeWidth={1} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </RechartsPieChart>
              </ResponsiveContainer>
              {/* Inner ring total label */}
              <div className="absolute flex flex-col items-center justify-center">
                <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold">Total</span>
                <span className="text-sm font-extrabold text-white mt-0.5">{formatCurrency(totalExpense)}</span>
              </div>
            </div>

            {/* Legend list */}
            <div className="space-y-2 overflow-y-auto max-h-[190px] pr-2">
              {displayData.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs py-0.5 hover:bg-white/2 hover:px-1 rounded transition-all">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-2 w-2 rounded-full shrink-0" style={{ backgroundColor: item.color }}></span>
                    <span className="text-gray-400 font-medium truncate">{item.name}</span>
                  </div>
                  <span className="text-white font-semibold text-[11px] ml-2 shrink-0">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 text-center mt-auto">
            <p className="text-[10px] text-gray-400">
              Total Expense: <span className="text-purple-400 font-bold text-xs">{formatCurrency(totalExpense)}</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
}
