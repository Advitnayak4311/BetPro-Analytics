import React, { useState } from 'react';
import { useBets } from '../context/BetContext';
import { formatCurrency, cn } from '../lib/utils';
import { Edit2, Trash2, Search, Filter, Download, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Transactions = () => {
  const { filteredBets, deleteBet, persons, activePerson, setActivePerson } = useBets();
  const [searchTerm, setSearchTerm] = useState('');

  const displayedBets = filteredBets.filter(bet => 
    bet.person.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bet.date.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Transactions</h1>
          <p className="text-slate-500 mt-1">Manage and filter your betting history.</p>
        </div>
        <Link to="/add" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add New Entry
        </Link>
      </header>

      <div className="card">
        <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search by date or person..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select 
              value={activePerson}
              onChange={(e) => setActivePerson(e.target.value)}
              className="input-field w-40"
            >
              <option value="All">All Persons</option>
              {persons.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <button className="btn-secondary flex items-center gap-2">
              <Download className="w-4 h-4" /> Export
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="px-4 py-4 font-semibold text-slate-600 dark:text-slate-400">Date</th>
                <th className="px-4 py-4 font-semibold text-slate-600 dark:text-slate-400">Person</th>
                <th className="px-4 py-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Investment</th>
                <th className="px-4 py-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Return</th>
                <th className="px-4 py-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Profit</th>
                <th className="px-4 py-4 font-semibold text-slate-600 dark:text-slate-400 text-right">Status</th>
                <th className="px-4 py-4 font-semibold text-slate-600 dark:text-slate-400 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {displayedBets.length > 0 ? displayedBets.map((bet) => (
                <tr key={bet.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                  <td className="px-4 py-4 text-sm">{bet.date}</td>
                  <td className="px-4 py-4 font-medium">{bet.person}</td>
                  <td className="px-4 py-4 text-sm text-right">{formatCurrency(bet.investment)}</td>
                  <td className="px-4 py-4 text-sm text-right">{formatCurrency(bet.total)}</td>
                  <td className={cn(
                    "px-4 py-4 text-sm font-bold text-right",
                    bet.profit > 0 ? "text-success" : bet.profit < 0 ? "text-danger" : "text-slate-500"
                  )}>
                    {bet.profit > 0 ? '+' : ''}{formatCurrency(bet.profit)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <span className={cn(
                      "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      bet.profit > 0 ? "bg-success/10 text-success" : bet.profit < 0 ? "bg-danger/10 text-danger" : "bg-slate-100 text-slate-500"
                    )}>
                      {bet.profit > 0 ? 'WIN' : bet.profit < 0 ? 'LOSS' : 'VOID'}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex justify-center gap-2">
                      <button className="p-2 hover:bg-primary-50 hover:text-primary-600 rounded-lg transition-colors">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteBet(bet.id)}
                        className="p-2 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="7" className="px-4 py-12 text-center text-slate-500">
                    No transactions found. Add your first bet to get started!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
