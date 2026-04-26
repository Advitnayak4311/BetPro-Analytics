import React, { useState } from 'react';
import { useBets } from '../context/BetContext';
import { formatCurrency, cn } from '../lib/utils';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart as PieChartIcon, 
  Activity, 
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Wallet,
  Plus,
  Banknote
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar, Legend
} from 'recharts';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, color }) => (
  <div className="card group hover:shadow-premium-hover transition-all duration-300">
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-xl", color)}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      {trend && (
        <div className={cn(
          "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-lg",
          trend === 'up' ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
        )}>
          {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          {trendValue}%
        </div>
      )}
    </div>
    <h3 className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-800 dark:text-white mt-1">{value}</p>
  </div>
);

const Dashboard = () => {
  const { filteredBets, stats, goal, addRecharge } = useBets();
  const [isRechargeOpen, setIsRechargeOpen] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState('');

  const handleRechargeSubmit = (e) => {
    e.preventDefault();
    if (rechargeAmount && !isNaN(rechargeAmount)) {
      addRecharge(rechargeAmount);
      setRechargeAmount('');
      setIsRechargeOpen(false);
    }
  };

  // Prepare data for charts
  const chartData = filteredBets.slice().reverse().map(bet => ({
    date: bet.date,
    profit: bet.profit,
    investment: bet.investment,
    return: bet.total
  }));

  const pieData = [
    { name: 'Wins', value: stats.winCount, color: '#10b981' },
    { name: 'Losses', value: stats.lossCount, color: '#ef4444' },
    { name: 'Neutral', value: stats.neutralCount, color: '#94a3b8' },
  ];

  const goalProgress = Math.max(0, Math.min(((stats.totalProfit || 0) / (goal || 1)) * 100, 100));

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Analytics Overview</h1>
          <p className="text-slate-500 mt-1">Track your performance and insights in real-time.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setIsRechargeOpen(true)}
            className="btn-secondary flex items-center gap-2 border-primary-200 hover:border-primary-500 hover:text-primary-600"
          >
            <Plus className="w-4 h-4" /> Recharge Account
          </button>
          <div className="glass px-4 py-2 rounded-xl flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium">Performance Score: <span className="text-primary-600">85/100</span></span>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Recharge" 
          value={formatCurrency(stats.totalRecharge)} 
          icon={Wallet}
          color="bg-primary-500"
        />
        <StatCard 
          title="Net Profit/Loss" 
          value={formatCurrency(stats.totalProfit || 0)} 
          icon={stats.totalProfit >= 0 ? TrendingUp : TrendingDown}
          trend={stats.totalProfit >= 0 ? 'up' : 'down'}
          trendValue={Math.abs(stats.roi || 0).toFixed(1)}
          color={stats.totalProfit >= 0 ? "bg-success" : "bg-danger"}
        />
        <StatCard 
          title="Remaining Balance" 
          value={formatCurrency(stats.currentBalance)} 
          icon={Banknote}
          color="bg-accent-500"
        />
        <StatCard 
          title="ROI" 
          value={`${(stats.roi || 0).toFixed(1)}%`} 
          icon={PieChartIcon}
          color="bg-warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="card lg:col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Profit Trend</h2>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <div className="w-3 h-3 rounded-full bg-primary-500"></div> Investment
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-500">
                <div className="w-3 h-3 rounded-full bg-success"></div> Profit
              </span>
            </div>
          </div>
          <div className="h-80 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorInvest" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="profit" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorProfit)" />
                  <Area type="monotone" dataKey="investment" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorInvest)" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                No trend data available. Start adding transactions!
              </div>
            )}
          </div>
        </div>

        {/* Side Panels */}
        <div className="space-y-8">
          {/* Win/Loss Pie */}
          <div className="card h-full flex flex-col">
            <h2 className="text-xl font-bold mb-6">Distribution</h2>
            <div className="flex-1 min-h-[250px] w-full flex items-center justify-center">
              {stats.winCount + stats.lossCount + stats.neutralCount > 0 ? (
                <ResponsiveContainer width="99%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                  No distribution data yet
                </div>
              )}
            </div>
            <div className="flex justify-center gap-4 mt-4">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs font-medium text-slate-500">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Goal Tracker */}
          <div className="card bg-gradient-to-br from-primary-600 to-accent-600 text-white border-none">
            <div className="flex items-center gap-3 mb-4">
              <Target className="w-6 h-6" />
              <h2 className="text-lg font-bold">Goal Progress</h2>
            </div>
            <p className="text-primary-100 text-sm mb-2">Target: {formatCurrency(goal)}</p>
            <div className="w-full bg-white/20 rounded-full h-3 mb-4 overflow-hidden">
              <div 
                className="bg-white h-full transition-all duration-1000"
                style={{ width: `${goalProgress}%` }}
              />
            </div>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-xs text-primary-100">Current Profit</p>
                <p className="text-2xl font-bold">{formatCurrency(stats.totalProfit)}</p>
              </div>
              <p className="text-sm font-bold bg-white/20 px-2 py-1 rounded-lg">
                {goalProgress.toFixed(0)}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5 text-warning" />
            AI Insights
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-l-4 border-primary-500">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <span className="font-bold text-primary-600">Pattern Detected:</span> Your ROI is 25% higher when you invest less than ₹500.
              </p>
            </div>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border-l-4 border-success">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <span className="font-bold text-success">Winning Streak:</span> You have a 3-day winning streak for "Me" profile.
              </p>
            </div>
          </div>
        </div>

        <div className="card border-l-4 border-danger">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-danger" />
            Risk Alerts
          </h2>
          <div className="space-y-4">
            {stats.roi < -10 && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
                <p className="text-sm text-red-600 dark:text-red-400 font-medium">
                  High Risk: Your overall ROI has dropped below -10%. Consider reviewing your strategy.
                </p>
              </div>
            )}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
              <p className="text-sm text-slate-600 dark:text-slate-300">
                No critical risks detected for the current active period.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Recharge Modal */}
      {isRechargeOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
          <div className="card w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold">Recharge Account</h2>
              <button onClick={() => setIsRechargeOpen(false)} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                <Plus className="w-5 h-5 rotate-45" />
              </button>
            </div>
            <form onSubmit={handleRechargeSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-600">Enter Amount (₹)</label>
                <input 
                  type="number" 
                  value={rechargeAmount}
                  onChange={(e) => setRechargeAmount(e.target.value)}
                  className="input-field text-lg font-bold"
                  placeholder="0.00"
                  autoFocus
                  required
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" className="btn-primary flex-1">Confirm Recharge</button>
                <button type="button" onClick={() => setIsRechargeOpen(false)} className="btn-secondary">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
