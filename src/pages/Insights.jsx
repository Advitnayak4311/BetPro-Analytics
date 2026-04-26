import React, { useMemo } from 'react';
import { useBets } from '../context/BetContext';
import { formatCurrency, cn } from '../lib/utils';
import { 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  Target, 
  Clock, 
  BarChart2,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';
import { format, parseISO, getDay } from 'date-fns';

const Insights = () => {
  const { filteredBets, stats } = useBets();

  const analytics = useMemo(() => {
    if (filteredBets.length === 0) return null;

    // 1. Day of Week Performance
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const dayPerformance = days.map(day => ({ day, profit: 0, count: 0 }));
    
    // 2. Investment Range Performance
    const ranges = [
      { label: '< ₹200', min: 0, max: 200, profit: 0, count: 0 },
      { label: '₹200 - ₹500', min: 200, max: 500, profit: 0, count: 0 },
      { label: '₹500 - ₹1000', min: 500, max: 1000, profit: 0, count: 0 },
      { label: '> ₹1000', min: 1000, max: Infinity, profit: 0, count: 0 },
    ];

    filteredBets.forEach(bet => {
      const dayIndex = getDay(parseISO(bet.date));
      dayPerformance[dayIndex].profit += bet.profit;
      dayPerformance[dayIndex].count += 1;

      const range = ranges.find(r => bet.investment >= r.min && bet.investment < r.max);
      if (range) {
        range.profit += bet.profit;
        range.count += 1;
      }
    });

    // 3. Streak Analysis
    let currentStreak = 0;
    let maxWinStreak = 0;
    let maxLossStreak = 0;
    let tempWin = 0;
    let tempLoss = 0;

    [...filteredBets].reverse().forEach(bet => {
      if (bet.profit > 0) {
        tempWin++;
        tempLoss = 0;
        maxWinStreak = Math.max(maxWinStreak, tempWin);
      } else if (bet.profit < 0) {
        tempLoss++;
        tempWin = 0;
        maxLossStreak = Math.max(maxLossStreak, tempLoss);
      }
    });

    return {
      dayPerformance,
      ranges,
      maxWinStreak,
      maxLossStreak,
      bestDay: [...dayPerformance].sort((a, b) => b.profit - a.profit)[0],
      worstDay: [...dayPerformance].sort((a, b) => a.profit - b.profit)[0]
    };
  }, [filteredBets]);

  if (!analytics) {
    return (
      <div className="card flex flex-col items-center justify-center p-20 text-center">
        <Zap className="w-12 h-12 text-slate-300 mb-4" />
        <h2 className="text-xl font-bold">No Data for Insights</h2>
        <p className="text-slate-500">Add more transactions to unlock AI-powered pattern detection.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">AI Bet Insights</h1>
        <p className="text-slate-500 mt-1">Deep analysis of your betting patterns and risk levels.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Highlights */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="card border-l-4 border-success">
            <h3 className="text-slate-500 text-sm font-medium mb-1">Most Profitable Day</h3>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">{analytics.bestDay.day}</p>
            <p className="text-success text-sm font-bold mt-1">+{formatCurrency(analytics.bestDay.profit)} profit</p>
          </div>
          <div className="card border-l-4 border-danger">
            <h3 className="text-slate-500 text-sm font-medium mb-1">Least Profitable Day</h3>
            <p className="text-2xl font-bold text-slate-800 dark:text-white">{analytics.worstDay.day}</p>
            <p className="text-danger text-sm font-bold mt-1">{formatCurrency(analytics.worstDay.profit)} loss</p>
          </div>
          <div className="card flex items-center gap-4">
            <div className="p-3 bg-primary-100 dark:bg-primary-900/30 rounded-xl text-primary-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-slate-500 text-sm font-medium">Best Win Streak</h3>
              <p className="text-xl font-bold">{analytics.maxWinStreak} Consecutive</p>
            </div>
          </div>
          <div className="card flex items-center gap-4">
            <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl text-red-600">
              <XCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-slate-500 text-sm font-medium">Worst Loss Streak</h3>
              <p className="text-xl font-bold">{analytics.maxLossStreak} Consecutive</p>
            </div>
          </div>
        </div>

        {/* Risk Score */}
        <div className="card bg-gradient-to-br from-slate-900 to-slate-800 text-white flex flex-col items-center justify-center text-center p-8">
          <h3 className="text-slate-400 font-medium mb-4">Risk Profile Score</h3>
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-700" />
              <circle 
                cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                className={cn(stats.roi > 0 ? "text-success" : "text-danger")}
                strokeDasharray="364"
                strokeDashoffset={364 - (Math.min(Math.max(stats.roi + 50, 0), 100) / 100) * 364}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute text-3xl font-bold">{(Math.min(Math.max(stats.roi + 50, 0), 100)).toFixed(0)}</span>
          </div>
          <p className="mt-4 text-sm text-slate-300">
            {stats.roi > 10 ? "Conservative / High Growth" : stats.roi > -5 ? "Moderate Risk" : "High Risk / Aggressive"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Day Performance Chart */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary-500" /> Day of Week Analytics
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.dayPerformance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" tick={{fontSize: 12}} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Bar dataKey="profit" radius={[4, 4, 0, 0]}>
                  {analytics.dayPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.profit >= 0 ? '#10b981' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Investment Range Chart */}
        <div className="card">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            <BarChart2 className="w-5 h-5 text-accent-500" /> Profit by Investment Size
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics.ranges} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="label" type="category" width={100} tick={{fontSize: 11}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  formatter={(value) => formatCurrency(value)}
                />
                <Bar dataKey="profit" radius={[0, 4, 4, 0]}>
                  {analytics.ranges.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.profit >= 0 ? '#8b5cf6' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Pattern Alerts */}
      <div className="card bg-primary-50 dark:bg-primary-900/10 border-primary-100 dark:border-primary-900/30">
        <h3 className="font-bold flex items-center gap-2 mb-4 text-primary-800 dark:text-primary-300">
          <Zap className="w-5 h-5 text-primary-500" /> Detected Patterns
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-3 items-start">
            <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Your largest losses occur on <strong>{analytics.worstDay.day}</strong>. Consider lowering your stakes on this day.
            </p>
          </div>
          <div className="flex gap-3 items-start">
            <Target className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-600 dark:text-slate-400">
              You are most consistent with <strong>{analytics.ranges.sort((a,b) => b.profit - a.profit)[0].label}</strong> investments. This is your "Sweet Spot".
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;
