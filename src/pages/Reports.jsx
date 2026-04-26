import React, { useMemo } from 'react';
import { useBets } from '../context/BetContext';
import { formatCurrency, cn } from '../lib/utils';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar, Filter, FileText, Download } from 'lucide-react';
import { startOfDay, startOfWeek, startOfMonth, format, isSameDay, isSameWeek, isSameMonth } from 'date-fns';

const Reports = () => {
  const { filteredBets } = useBets();

  const aggregations = useMemo(() => {
    const daily = {};
    const weekly = {};
    const monthly = {};

    filteredBets.forEach(bet => {
      const date = new Date(bet.date);
      const dKey = format(date, 'yyyy-MM-dd');
      const wKey = format(startOfWeek(date), 'yyyy-ww');
      const mKey = format(date, 'yyyy-MM');

      // Daily
      if (!daily[dKey]) daily[dKey] = { label: format(date, 'MMM dd'), investment: 0, profit: 0 };
      daily[dKey].investment += Number(bet.investment);
      daily[dKey].profit += Number(bet.profit);

      // Weekly
      if (!weekly[wKey]) weekly[wKey] = { label: `Week ${format(date, 'ww')}`, investment: 0, profit: 0 };
      weekly[wKey].investment += Number(bet.investment);
      weekly[wKey].profit += Number(bet.profit);

      // Monthly
      if (!monthly[mKey]) monthly[mKey] = { label: format(date, 'MMM yyyy'), investment: 0, profit: 0 };
      monthly[mKey].investment += Number(bet.investment);
      monthly[mKey].profit += Number(bet.profit);
    });

    return {
      daily: Object.values(daily).slice(-7),
      weekly: Object.values(weekly).slice(-4),
      monthly: Object.values(monthly).slice(-6)
    };
  }, [filteredBets]);

  return (
    <div className="space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Performance Reports</h1>
          <p className="text-slate-500 mt-1">Aggregated analytics for better decision making.</p>
        </div>
        <button className="btn-primary flex items-center gap-2">
          <Download className="w-4 h-4" /> Download PDF Report
        </button>
      </header>

      <div className="grid grid-cols-1 gap-8">
        {/* Daily Report Card */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary-500" /> Daily Breakdown (Last 7 Days)
            </h2>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={aggregations.daily}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="label" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="investment" name="Investment" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
                <Bar dataKey="profit" name="Profit" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Weekly Report Card */}
          <div className="card">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Filter className="w-5 h-5 text-accent-500" /> Weekly Summary
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={aggregations.weekly}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="profit" name="Profit" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Report Card */}
          <div className="card">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <FileText className="w-5 h-5 text-warning" /> Monthly Summary
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={aggregations.monthly}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="label" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="profit" name="Profit" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
