import React, { useState } from 'react';
import { formatCurrency, calculateROI } from '../lib/utils';
import { Calculator as CalcIcon, RefreshCw, Info, TrendingUp, Sparkles } from 'lucide-react';

const Calculator = () => {
  const [calc, setCalc] = useState({
    invest: '',
    return: '',
  });

  const profit = Number(calc.return) - Number(calc.invest);
  const roi = calculateROI(Number(calc.invest), Number(calc.return));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Smart Calculator</h1>
        <p className="text-slate-500 mt-1">Simulate and calculate potential returns.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profit Calculator */}
        <div className="card space-y-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
              <CalcIcon className="w-5 h-5 text-primary-600" />
            </div>
            <h2 className="text-xl font-bold">Profit Calculator</h2>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Initial Investment (₹)</label>
              <input 
                type="number" 
                value={calc.invest}
                onChange={(e) => setCalc({ ...calc, invest: e.target.value })}
                className="input-field text-lg font-bold"
                placeholder="Enter amount..."
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-600 dark:text-slate-400">Expected Return (₹)</label>
              <input 
                type="number" 
                value={calc.return}
                onChange={(e) => setCalc({ ...calc, return: e.target.value })}
                className="input-field text-lg font-bold"
                placeholder="Enter amount..."
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white space-y-4 shadow-xl">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <span className="text-slate-400">Calculated Profit</span>
              <span className={`text-2xl font-bold ${profit >= 0 ? 'text-success' : 'text-danger'}`}>
                {profit >= 0 ? '+' : ''}{formatCurrency(profit)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Return on Investment</span>
              <span className={`text-2xl font-bold ${roi >= 0 ? 'text-success' : 'text-danger'}`}>
                {roi.toFixed(2)}%
              </span>
            </div>
          </div>
        </div>

        {/* Quick Tips / Info */}
        <div className="space-y-6">
          <div className="card bg-primary-600 text-white border-none">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6" />
              <h2 className="text-xl font-bold">Quick Insights</h2>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <div className="bg-white/20 p-1 rounded-full h-fit mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-sm">A positive ROI above 10% is considered healthy for short-term trades.</p>
              </li>
              <li className="flex gap-3">
                <div className="bg-white/20 p-1 rounded-full h-fit mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-sm">Always account for platform fees when calculating your net return.</p>
              </li>
              <li className="flex gap-3">
                <div className="bg-white/20 p-1 rounded-full h-fit mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-sm">Risk only what you can afford to lose. Use the simulator for risk assessment.</p>
              </li>
            </ul>
          </div>

          <div className="card">
            <h3 className="font-bold flex items-center gap-2 mb-4">
              <Info className="w-4 h-4 text-primary-500" /> Formulas Used
            </h3>
            <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <p>Profit = Return - Investment</p>
              <p>ROI % = (Profit / Investment) × 100</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
