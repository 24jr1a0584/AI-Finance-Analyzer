import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import PieChart from '../components/PieChart';
import LineChart from '../components/LineChart';
import Recommendations from '../components/Recommendations';
import HealthScore from '../components/HealthScore';
import ProfileCard from '../components/ProfileCard';
import UploadCard from '../components/UploadCard';
import { mockAnalysisData } from '../utils/sampleData';
import { 
  Sparkles, 
  ArrowUpRight, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  AlertCircle,
  HelpCircle,
  Eye,
  Info
} from 'lucide-react';

export default function Dashboard({ activeTab, onTabChange }) {
  const [data, setData] = useState(mockAnalysisData);
  const [isMock, setIsMock] = useState(true);
  const [showUpload, setShowUpload] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);



  const handleUploadSuccess = (backendResult) => {
    // If backend didn't return some fields, default to mock structure but with backend values
    const mergedResult = {
      ...mockAnalysisData,
      ...backendResult,
      // Ensure sub-objects are merged or fallback
      summary: backendResult.summary || mockAnalysisData.summary,
      salary: backendResult.salary || mockAnalysisData.salary,
      category_summary: backendResult.category_summary || mockAnalysisData.category_summary,
      top_merchants: backendResult.top_merchants || mockAnalysisData.top_merchants,
      monthly_trend: backendResult.monthly_trend || mockAnalysisData.monthly_trend,
      prediction: backendResult.prediction || mockAnalysisData.prediction,
      financial_profile: backendResult.financial_profile || mockAnalysisData.financial_profile,
      anomalies: backendResult.anomalies || mockAnalysisData.anomalies,
      health_score: backendResult.health_score !== undefined ? backendResult.health_score : mockAnalysisData.health_score,
      // Map flat string recommendations from backend to our object recommendation format
      recommendations: backendResult.recommendations 
        ? backendResult.recommendations.map((text, idx) => {
            const types = ['success', 'warning', 'info', 'purple'];
            const titles = ['AI Insight', 'Savings Advice', 'Trend', 'Security'];
            return {
              type: types[idx % types.length],
              title: titles[idx % titles.length],
              text: text
            };
          })
        : mockAnalysisData.recommendations
    };
    
    setData(mergedResult);
    setIsMock(false);
    setShowUpload(false);
  };

  const resetToMock = () => {
    setData(mockAnalysisData);
    setIsMock(true);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);
  };

  // Category progress bar color generator
  const getCategoryColor = (idx) => {
    const colors = [
      'bg-purple-500', 
      'bg-pink-500', 
      'bg-blue-500', 
      'bg-emerald-500', 
      'bg-amber-500', 
      'bg-gray-500'
    ];
    return colors[idx % colors.length];
  };

  // Mini sparkline for predictions
  const predictionSparklineData = [30, 45, 55, 48, 65, 58, 75];



  const renderDashboardTab = () => (
    <>
      {/* KPI Row */}
      <SummaryCards data={data} />

      {/* Row 1: Charts & Health Score */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <PieChart data={data} />
        </div>
        <div className="lg:col-span-1">
          <LineChart data={data} />
        </div>
        <div className="lg:col-span-1">
          <HealthScore score={data.health_score} />
        </div>
      </div>

      {/* Row 2: Category Table, Merchants, Prediction & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Analysis Table (4 cols) */}
        <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[380px]">
          <h3 className="text-sm font-bold text-white tracking-tight">Category Analysis</h3>
          <div className="flex-1 mt-4 overflow-y-auto pr-1">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="text-gray-500 border-b border-white/5 pb-2">
                  <th className="font-semibold pb-2">Category</th>
                  <th className="font-semibold text-right pb-2">Amount</th>
                  <th className="font-semibold text-right pb-2">Share</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {(data.category_summary || []).map((cat, idx) => (
                  <tr key={idx} className="hover:bg-white/2 transition-colors">
                    <td className="py-2.5 font-medium text-gray-300">
                      <div className="flex flex-col gap-1.5">
                        <span>{cat.category}</span>
                        <div className="h-1.5 w-24 bg-slate-900 rounded-full overflow-hidden border border-white/5">
                          <div 
                            className={`h-full rounded-full ${getCategoryColor(idx)}`}
                            style={{ width: `${cat.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 text-right font-semibold text-white">
                      {formatCurrency(cat.expense)}
                    </td>
                    <td className="py-2.5 text-right text-gray-400 font-medium">
                      {cat.percentage}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2 text-center text-[10px] text-gray-500 border-t border-white/5 pt-3">
            Sorted by highest spending
          </div>
        </div>

        {/* Top Merchants (4 cols) */}
        <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[380px]">
          <h3 className="text-sm font-bold text-white tracking-tight">Top Merchants</h3>
          <div className="flex-1 mt-4 space-y-3 overflow-y-auto pr-1">
            {(data.top_merchants || []).map((merchant, idx) => (
              <div key={idx} className="flex items-center justify-between p-2.5 bg-slate-950/40 rounded-xl border border-white/5 hover:border-purple-500/20 transition-all duration-200">
                <div className="flex items-center gap-3">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-purple-500/10 to-blue-500/10 border border-white/5 flex items-center justify-center text-purple-400 text-xs font-black">
                    {merchant.merchant ? merchant.merchant.charAt(0) : 'M'}
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-white">{merchant.merchant}</h4>
                    {merchant.count && (
                      <p className="text-[9px] text-gray-500 font-light mt-0.5">{merchant.count} Transactions</p>
                    )}
                  </div>
                </div>
                <span className="text-xs font-bold text-white">{formatCurrency(merchant.expense)}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 text-center text-[10px] text-gray-500 border-t border-white/5 pt-3">
            Displaying top 10 merchants
          </div>
        </div>

        {/* Next Month Prediction (4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-6 h-[380px]">
          {/* Prediction Card */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden flex-1 flex flex-col justify-between group">
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all duration-300"></div>
            
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Next Month Prediction</h3>
              
              <div className="flex items-end justify-between mt-4">
                <div>
                  <h2 className="text-2xl font-black text-white tracking-tight">
                    {formatCurrency(data.prediction?.predicted_expense)}
                  </h2>
                  <p className="text-[10px] text-gray-400 mt-1 font-light">Predicted Spending</p>
                </div>
                
                {/* Sparkline Spark Chart */}
                <div className="flex items-end gap-1 h-12 pb-1">
                  {predictionSparklineData.map((val, idx) => (
                    <div
                      key={idx}
                      className="w-1 bg-purple-500/30 rounded-full hover:bg-purple-400 transition-all"
                      style={{ height: `${val}%`, backgroundColor: idx === predictionSparklineData.length - 1 ? '#ec4899' : undefined }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[10px]">
              <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
                <TrendingUp className="h-3.5 w-3.5" />
                <span>+{data.prediction?.change_percent || 0}% from this month</span>
              </div>
              <span className="text-gray-500">ML Regressor</span>
            </div>
          </div>

          {/* Financial Profile Card */}
          <div className="flex-1">
            <ProfileCard 
              profile={data.financial_profile} 
              savingsRate={data.salary?.savings_percent} 
            />
          </div>
        </div>
      </div>

      {/* Row 3: AI Recommendations Panel (Large) & Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recommendations (4 cols) */}
        <div className="lg:col-span-4">
          <Recommendations data={data} />
        </div>

        {/* Recent Transactions (8 cols) */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Scrollable table (8 cols in subgrid) */}
          <div className="md:col-span-8 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[400px]">
            <h3 className="text-sm font-bold text-white tracking-tight">Recent Transactions</h3>
            <div className="flex-1 mt-4 overflow-y-auto pr-1">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="text-gray-500 border-b border-white/5 pb-2">
                    <th className="font-semibold pb-2">Date</th>
                    <th className="font-semibold pb-2">Merchant</th>
                    <th className="font-semibold pb-2">Category</th>
                    <th className="font-semibold text-right pb-2">Amount</th>
                    <th className="font-semibold text-center pb-2">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {(data.recent_transactions || []).map((tx, idx) => {
                    const isCredit = tx.type === 'Credit';
                    return (
                      <tr key={idx} className="hover:bg-white/2 transition-colors">
                        <td className="py-3 text-gray-400 font-light">{tx.date}</td>
                        <td className="py-3 font-semibold text-white">{tx.merchant}</td>
                        <td className="py-3">
                          <span className="bg-slate-900 border border-white/5 text-[9px] px-2 py-0.5 rounded-full text-gray-400">
                            {tx.category}
                          </span>
                        </td>
                        <td className={`py-3 text-right font-bold ${isCredit ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
                        </td>
                        <td className="py-3 text-center">
                          <span className="text-[9px] text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded-md border border-emerald-500/10">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Insights panel (4 cols in subgrid) */}
          <div className="md:col-span-4 flex flex-col justify-between gap-4 h-[400px]">
            <div className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col justify-between flex-1">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">AI Insights Summary</h3>
              <div className="space-y-4 mt-4">
                {(data.insights || []).map((insight, idx) => (
                  <div key={idx} className="border-b border-white/5 pb-2.5 last:border-0 last:pb-0">
                    <span className="text-[10px] text-gray-500 font-light block">{insight.label}</span>
                    <span className="text-xs font-bold text-white mt-1 block">{insight.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderTransactionsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Detailed Transactions List */}
      <div className="lg:col-span-8 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col min-h-[500px]">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <div>
            <h3 className="text-base font-bold text-white tracking-tight">Transaction Ledger</h3>
            <p className="text-[11px] text-gray-400 font-light mt-1">Detailed list of all records retrieved from statement</p>
          </div>
          <div className="bg-slate-900 border border-white/5 px-3 py-1.5 rounded-xl text-xs text-gray-300 font-medium">
            Total: {(data.recent_transactions || []).length} Transactions
          </div>
        </div>
        
        <div className="flex-1 mt-4 overflow-y-auto pr-1">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="text-gray-500 border-b border-white/5 pb-2">
                <th className="font-semibold pb-2">Date</th>
                <th className="font-semibold pb-2">Merchant</th>
                <th className="font-semibold pb-2">Category</th>
                <th className="font-semibold pb-2">Type</th>
                <th className="font-semibold text-right pb-2">Amount</th>
                <th className="font-semibold text-center pb-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(data.recent_transactions || []).map((tx, idx) => {
                const isCredit = tx.type === 'Credit';
                return (
                  <tr key={idx} className="hover:bg-white/2 transition-colors">
                    <td className="py-3.5 text-gray-400 font-light">{tx.date}</td>
                    <td className="py-3.5 font-semibold text-white">{tx.merchant}</td>
                    <td className="py-3.5">
                      <span className="bg-slate-900 border border-white/5 text-[9px] px-2.5 py-0.5 rounded-full text-gray-300">
                        {tx.category}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <span className={`text-[9px] px-2 py-0.5 rounded-md font-semibold ${isCredit ? 'text-emerald-400 bg-emerald-500/10' : 'text-amber-400 bg-amber-500/10'}`}>
                        {tx.type}
                      </span>
                    </td>
                    <td className={`py-3.5 text-right font-bold ${isCredit ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {isCredit ? '+' : '-'}{formatCurrency(tx.amount)}
                    </td>
                    <td className="py-3.5 text-center">
                      <span className="text-[9px] text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded-md border border-emerald-500/10">
                        {tx.status || 'Completed'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Sidebar Info: Merchants & Anomalies */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        {/* Top Merchants Card */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[280px]">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Statement Merchants</h3>
          <div className="flex-1 space-y-2.5 overflow-y-auto pr-1">
            {(data.top_merchants || []).map((merchant, idx) => (
              <div key={idx} className="flex items-center justify-between p-2 bg-slate-950/40 rounded-xl border border-white/5 hover:border-purple-500/20 transition-all">
                <span className="text-xs font-semibold text-white">{merchant.merchant}</span>
                <span className="text-xs font-bold text-purple-400">{formatCurrency(merchant.expense)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Anomaly Alerts Card */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col h-[280px]">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 text-rose-400 mb-3">
            <AlertCircle className="h-4 w-4" /> Anomaly Alerts
          </h3>
          <div className="flex-1 space-y-3 overflow-y-auto pr-1">
            {data.anomalies && data.anomalies.length > 0 ? (
              data.anomalies.map((anomaly, idx) => (
                <div key={idx} className="p-3 bg-rose-500/5 border border-rose-500/15 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{anomaly.merchant}</span>
                    <span className="text-xs font-black text-rose-400">{formatCurrency(anomaly.amount)}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[9px] text-gray-400">
                    <span>{anomaly.category}</span>
                    <span>{anomaly.date}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-4">
                <AlertCircle className="h-8 w-8 text-gray-600 mb-2" />
                <p className="text-xs text-gray-400">No anomalous spending detected in this statement.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderAnalyticsTab = () => (
    <div className="space-y-6">
      {/* Overview Analytics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PieChart data={data} />
        <LineChart data={data} />
      </div>

      {/* Category breakdown & details */}
      <div className="glass-panel p-6 rounded-2xl border border-white/5">
        <h3 className="text-sm font-bold text-white tracking-tight mb-4">Deep Category Analytics</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(data.category_summary || []).map((cat, idx) => (
            <div key={idx} className="p-4 bg-slate-950/40 rounded-2xl border border-white/5 flex flex-col justify-between h-[120px] hover:border-purple-500/20 transition-all">
              <div className="flex justify-between items-start">
                <span className="text-xs font-bold text-white">{cat.category}</span>
                <span className="text-[10px] text-purple-400 font-semibold bg-purple-500/10 px-2 py-0.5 rounded-full">{cat.percentage}% share</span>
              </div>
              <div className="mt-2">
                <span className="text-lg font-black text-white">{formatCurrency(cat.expense)}</span>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 mt-2">
                  <div 
                    className={`h-full rounded-full ${getCategoryColor(idx)}`}
                    style={{ width: `${cat.percentage}%` }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderBudgetsTab = () => {
    // Budget limit calculator
    const budgetItems = (data.category_summary || []).map((cat, idx) => {
      const limit = cat.category === 'Food & Dining' ? 60000 : cat.category === 'Shopping' ? 40000 : cat.expense * 1.25;
      const progress = (cat.expense / limit) * 100;
      return {
        ...cat,
        limit,
        progress: Math.min(progress, 100),
        isOver: cat.expense > limit
      };
    });

    const salaryData = data.salary || { income: 0, expense: 0, savings: 0, expense_percent: 0, savings_percent: 0 };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Budget list */}
        <div className="lg:col-span-8 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col min-h-[450px]">
          <h3 className="text-base font-bold text-white tracking-tight">Category Budgets</h3>
          <p className="text-[11px] text-gray-400 font-light mt-1 mb-6">Track your category limits and monthly progress</p>

          <div className="space-y-6 flex-1 overflow-y-auto pr-1">
            {budgetItems.map((budget, idx) => (
              <div key={idx} className="p-4 bg-slate-950/40 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <span className="text-xs font-bold text-white">{budget.category}</span>
                    <span className="text-[9px] text-gray-500 ml-2">Limit: {formatCurrency(budget.limit)}</span>
                  </div>
                  <span className={`text-xs font-bold ${budget.isOver ? 'text-rose-400' : 'text-emerald-400'}`}>
                    {formatCurrency(budget.expense)} / {budget.isOver ? 'Over Limit' : 'Active'}
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={`h-full rounded-full ${budget.isOver ? 'bg-rose-500' : getCategoryColor(idx)}`}
                    style={{ width: `${budget.progress}%` }}
                  ></div>
                </div>
                <div className="flex justify-between items-center mt-1.5 text-[9px] text-gray-500">
                  <span>{budget.progress.toFixed(0)}% utilization</span>
                  <span>Remaining: {formatCurrency(Math.max(0, budget.limit - budget.expense))}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget overview side panel */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Salary utilization statistics */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col justify-between h-[230px]">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Salary Breakdown</h3>
            <div className="space-y-4 my-auto">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Total Income</span>
                <span className="text-sm font-bold text-white">{formatCurrency(salaryData.income)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Total Expenses ({salaryData.expense_percent}%)</span>
                <span className="text-sm font-bold text-rose-400">{formatCurrency(salaryData.expense)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Net Savings ({salaryData.savings_percent}%)</span>
                <span className="text-sm font-bold text-emerald-400">{formatCurrency(salaryData.savings)}</span>
              </div>
            </div>
            <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5 mt-2">
              <div className="h-full bg-purple-500 rounded-full" style={{ width: `${salaryData.expense_percent}%` }}></div>
            </div>
          </div>

          {/* Budget Quick Tips */}
          <div className="glass-panel p-6 rounded-2xl border border-white/5 flex-1 flex flex-col justify-between">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
              <Sparkles className="h-4 w-4 text-purple-400" /> Budget Optimization
            </h3>
            <div className="text-xs text-gray-300 font-light leading-relaxed space-y-3">
              <p>• Try allocating your salary using the <strong>50/30/20 rule</strong>: 50% for Needs, 30% for Wants, and 20% for Savings.</p>
              <p>• Reduce spending in <strong>{(data.category_summary || [])[0]?.category || 'top'}</strong> to quickly improve your savings buffer.</p>
              <p>• Avoid making large shopping runs on weekends, as weekend transaction volumes correlate to higher impulse buying.</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderGoalsTab = () => {
    const salaryData = data.salary || { income: 0, expense: 0, savings: 0, savings_percent: 0 };
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Goals details */}
        <div className="lg:col-span-8 glass-panel p-6 rounded-2xl border border-white/5 flex flex-col min-h-[450px]">
          <h3 className="text-base font-bold text-white tracking-tight">Active Financial Goals</h3>
          <p className="text-[11px] text-gray-400 font-light mt-1 mb-6">Create and monitor savings benchmarks and target funds</p>

          {/* Goals list */}
          <div className="space-y-6 flex-1 overflow-y-auto">
            {/* Emergency Fund */}
            <div className="p-4 bg-slate-950/40 rounded-2xl border border-white/5 hover:border-purple-500/20 transition-all">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <span className="text-xs font-bold text-white">Emergency Fund (6 Months Expenses)</span>
                  <p className="text-[9px] text-gray-500 font-light mt-0.5">Target: {formatCurrency(salaryData.expense * 6)}</p>
                </div>
                <span className="text-xs font-bold text-purple-400">
                  {formatCurrency(salaryData.savings * 3.5)} / 58% Saved
                </span>
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: '58%' }}></div>
              </div>
              <div className="flex justify-between items-center mt-1.5 text-[9px] text-gray-500">
                <span>Monthly contributions from savings: {formatCurrency(salaryData.savings * 0.4)}</span>
                <span>Est. time to completion: 8.5 months</span>
              </div>
            </div>

            {/* Retirement Savings */}
            <div className="p-4 bg-slate-950/40 rounded-2xl border border-white/5 hover:border-purple-500/20 transition-all">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <span className="text-xs font-bold text-white">Investment / Retirement Fund</span>
                  <p className="text-[9px] text-gray-500 font-light mt-0.5">Annual Target: {formatCurrency(salaryData.income * 2)}</p>
                </div>
                <span className="text-xs font-bold text-purple-400">
                  {formatCurrency(salaryData.savings * 1.5)} / 15% Saved
                </span>
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: '15%' }}></div>
              </div>
              <div className="flex justify-between items-center mt-1.5 text-[9px] text-gray-500">
                <span>Monthly contributions from savings: {formatCurrency(salaryData.savings * 0.3)}</span>
                <span>Est. time to completion: 34 months</span>
              </div>
            </div>

            {/* Travel / Holiday Goal */}
            <div className="p-4 bg-slate-950/40 rounded-2xl border border-white/5 hover:border-purple-500/20 transition-all">
              <div className="flex justify-between items-center mb-2">
                <div>
                  <span className="text-xs font-bold text-white">Holiday / Travel Fund</span>
                  <p className="text-[9px] text-gray-500 font-light mt-0.5">Target: {formatCurrency(150000)}</p>
                </div>
                <span className="text-xs font-bold text-purple-400">
                  {formatCurrency(120000)} / 80% Saved
                </span>
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full" style={{ width: '80%' }}></div>
              </div>
              <div className="flex justify-between items-center mt-1.5 text-[9px] text-gray-500">
                <span>Monthly contributions from savings: {formatCurrency(salaryData.savings * 0.25)}</span>
                <span>Est. time to completion: 1.8 months</span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info: Health score & Profile card */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <HealthScore score={data.health_score} />
          <ProfileCard 
            profile={data.financial_profile} 
            savingsRate={salaryData.savings_percent} 
          />
        </div>
      </div>
    );
  };

  const renderInsightsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Recommendations Panel */}
      <div className="lg:col-span-8">
        <Recommendations data={data} />
      </div>

      {/* Predictions & Anomalies Panel */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        {/* ML Prediction Card */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden flex flex-col justify-between group h-[220px]">
          <div className="absolute -top-16 -right-16 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-all duration-300"></div>
          
          <div>
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Predictive Modeling</h3>
            <div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                {formatCurrency(data.prediction?.predicted_expense)}
              </h2>
              <p className="text-[10px] text-gray-400 mt-1 font-light">Predicted Expense Next Month</p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[10px]">
            <div className="flex items-center gap-1.5 text-rose-400 font-semibold">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>+{data.prediction?.change_percent || 0}% spending drift</span>
            </div>
            <span className="text-gray-500">Linear Regressor</span>
          </div>
        </div>

        {/* Anomaly Detections */}
        <div className="glass-panel p-6 rounded-2xl border border-white/5 flex flex-col min-h-[220px]">
          <h3 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5 mb-3">
            <AlertCircle className="h-4 w-4" /> Isolation Forest Anomalies
          </h3>
          <div className="flex-1 space-y-3 overflow-y-auto">
            {data.anomalies && data.anomalies.length > 0 ? (
              data.anomalies.map((anomaly, idx) => (
                <div key={idx} className="p-3 bg-rose-500/5 border border-rose-500/15 rounded-xl">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{anomaly.merchant}</span>
                    <span className="text-xs font-black text-rose-400">{formatCurrency(anomaly.amount)}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-[9px] text-gray-400">
                    <span>{anomaly.category}</span>
                    <span>{anomaly.date}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-4">
                <AlertCircle className="h-6 w-6 text-gray-500 mb-1" />
                <p className="text-[10px] text-gray-400">No anomalous spending patterns discovered.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const renderReportsTab = () => {
    const totalTransactions = (data.recent_transactions || []).length;
    const topCategory = (data.category_summary || [])[0]?.category || 'None';
    const topCategoryExpense = (data.category_summary || [])[0]?.expense || 0;
    const salaryData = data.salary || { income: 0, expense: 0, savings: 0, savings_percent: 0 };
    
    return (
      <div className="glass-panel p-8 rounded-2xl border border-white/5 space-y-8 max-w-4xl mx-auto">
        {/* Report Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-white/5 pb-6">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Statement Analysis Report</h2>
            <p className="text-xs text-gray-400 mt-1">Generated by AI Finance Engine on {new Date().toLocaleDateString()}</p>
          </div>
          <div className="text-left md:text-right mt-3 md:mt-0">
            <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider">Account Classification</span>
            <h3 className="text-sm font-bold text-white">{data.financial_profile?.financial_type}</h3>
          </div>
        </div>

        {/* Summary Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-gray-500 font-light block">Income Analyzed</span>
            <span className="text-base font-black text-white mt-1 block">{formatCurrency(salaryData.income)}</span>
          </div>
          <div className="p-4 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-gray-500 font-light block">Expenses Analyzed</span>
            <span className="text-base font-black text-rose-400 mt-1 block">{formatCurrency(salaryData.expense)}</span>
          </div>
          <div className="p-4 bg-slate-950/40 rounded-xl border border-white/5">
            <span className="text-[10px] text-gray-500 font-light block">Net Savings Rate</span>
            <span className="text-base font-black text-emerald-400 mt-1 block">{formatCurrency(salaryData.savings)} ({salaryData.savings_percent}%)</span>
          </div>
        </div>

        {/* Narrative & Details */}
        <div className="space-y-4 text-xs text-gray-300 font-light leading-relaxed">
          <h3 className="text-sm font-semibold text-white">Executive Highlights</h3>
          <p>
            The system processed a total of <strong>{totalTransactions}</strong> statement items. The analysis indicates a financial type of 
            <strong> {data.financial_profile?.financial_type}</strong>, with a spending overhead of <strong>{salaryData.expense_percent}%</strong> of total income. 
            This translates to a total net saving of <strong>{formatCurrency(salaryData.savings)}</strong> for the statement window.
          </p>
          <p>
            Your largest expenditure block occurred in the <strong>{topCategory}</strong> category, capturing <strong>{formatCurrency(topCategoryExpense)}</strong>, 
            which comprises <strong>{(data.category_summary || [])[0]?.percentage || 0}%</strong> of overall expenditures. 
            The system detected <strong>{data.anomalies ? data.anomalies.length : 0} unusual/outlier transaction events</strong>, which have been flagged in the ledger for auditing.
          </p>
          <p>
            Using a Linear Regression forecast model, the upcoming period's expenses are predicted at <strong>{formatCurrency(data.prediction?.predicted_expense)}</strong>, 
            representing a projected <strong>{data.prediction?.change_percent || 0}% change</strong> relative to the current analysis cycle.
          </p>
        </div>

        {/* Download Button Mock */}
        <div className="border-t border-white/5 pt-6 flex justify-end">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all shadow-md shadow-purple-500/15"
          >
            Print Full Report
          </button>
        </div>
      </div>
    );
  };

  const renderSettingsTab = () => (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 max-w-2xl mx-auto space-y-6">
      <h3 className="text-base font-bold text-white tracking-tight">System Preferences</h3>
      <p className="text-[11px] text-gray-400 font-light mt-1">Configure profile and dashboard visualization defaults</p>

      <div className="divide-y divide-white/5 space-y-6">
        {/* User Card info */}
        <div className="flex items-center gap-4 pb-6">
          <div className="h-12 w-12 rounded-full bg-purple-600 flex items-center justify-center text-white text-base font-bold">
            KH
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">konduru hema sai vaishnavi</h4>
            <span className="text-xs text-purple-400">Premium Subscription Active</span>
          </div>
        </div>

        {/* API connection details */}
        <div className="py-6 space-y-4">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Engine Status</h4>
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-300">Backend Endpoint Connection</span>
            <span className="text-emerald-400 font-semibold">ONLINE (FastAPI Port 8000)</span>
          </div>
          <div className="flex justify-between items-center text-xs mt-2">
            <span className="text-gray-300">Predictive ML Model</span>
            <span className="text-gray-400">Scikit-Learn Linear Regression</span>
          </div>
          <div className="flex justify-between items-center text-xs mt-2">
            <span className="text-gray-300">Anomaly Engine Model</span>
            <span className="text-gray-400">Isolation Forest (100 estimators)</span>
          </div>
        </div>

        {/* Mock settings toggles */}
        <div className="py-6 space-y-4 text-xs">
          <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Preference Flags</h4>
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Enable anomaly desktop alerts</span>
            <input type="checkbox" defaultChecked className="accent-purple-500 h-4 w-4 bg-slate-900 border-white/5 rounded" />
          </div>
          <div className="flex justify-between items-center mt-3">
            <span className="text-gray-300">Include credits in predictive projections</span>
            <input type="checkbox" className="accent-purple-500 h-4 w-4 bg-slate-900 border-white/5 rounded" />
          </div>
          <div className="flex justify-between items-center mt-3">
            <span className="text-gray-300">High contrast chart styling</span>
            <input type="checkbox" className="accent-purple-500 h-4 w-4 bg-slate-900 border-white/5 rounded" />
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return renderDashboardTab();
      case 'transactions':
        return renderTransactionsTab();
      case 'analytics':
        return renderAnalyticsTab();
      case 'budgets':
        return renderBudgetsTab();
      case 'goals':
        return renderGoalsTab();
      case 'insights':
        return renderInsightsTab();
      case 'reports':
        return renderReportsTab();
      case 'settings':
        return renderSettingsTab();
      default:
        return renderDashboardTab();
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen overflow-y-auto bg-slate-950/20">
      <Navbar 
        onUploadClick={() => setShowUpload(true)} 
        onProfileClick={() => onTabChange && onTabChange('settings')} 
      />

      {/* Main dashboard content container */}
      <main className="flex-1 p-6 space-y-6 max-w-7xl mx-auto w-full">
        
        {/* Mock/Simulated Data Banner */}
        {isMock && (
          <div className="bg-gradient-to-r from-purple-900/40 via-blue-900/30 to-purple-900/40 border border-purple-500/20 px-4 py-3 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg shadow-purple-500/5 animate-pulse">
            <div className="flex items-center gap-2.5 text-xs text-purple-300">
              <Zap className="h-4.5 w-4.5 text-yellow-400 shrink-0" />
              <span>
                <strong>Simulated Overview:</strong> Showing demonstration data. Click <strong>Upload CSV</strong> in the navbar to analyze your own bank statement.
              </span>
            </div>
            <button
              onClick={() => setShowUpload(true)}
              className="text-[10px] font-bold text-white bg-purple-600 hover:bg-purple-700 px-3.5 py-1.5 rounded-lg transition-all"
            >
              Upload Now
            </button>
          </div>
        )}

        {!isMock && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-3 rounded-2xl flex items-center justify-between gap-3 text-xs text-emerald-400">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span>
                <strong>Live Insights:</strong> Displaying insights generated from your uploaded statement.
              </span>
            </div>
            <button
              onClick={resetToMock}
              className="text-[10px] font-semibold text-emerald-400 hover:text-emerald-300 underline"
            >
              Reset to Mock Data
            </button>
          </div>
        )}

        {/* Upload Modal Overlay */}
        {showUpload && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
            <div className="w-full max-w-2xl shadow-2xl relative">
              <UploadCard 
                onUploadSuccess={handleUploadSuccess} 
                onClose={() => setShowUpload(false)} 
              />
            </div>
          </div>
        )}

        {/* Dynamic Tab Content */}
        {renderTabContent()}

        {/* Footer */}
        <footer className="border-t border-white/5 pt-6 pb-4 text-center flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-gray-500">
          <p>© 2026 AI Finance Advisor. All rights reserved.</p>
          <p>Made with ❤️ for smart finance.</p>
        </footer>
      </main>
    </div>
  );
}
