import React, { useState } from 'react';
import { useBets } from '../context/BetContext';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, calculateProfit, calculateROI } from '../lib/utils';
import { Save, X, UserPlus, Calendar, Wallet, Banknote } from 'lucide-react';

const AddEntry = () => {
  const { addBet, persons } = useBets();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    person: 'Me',
    date: new Date().toISOString().split('T')[0],
    investment: '',
    returnAmount: '',
  });

  const [isNewPerson, setIsNewPerson] = useState(false);
  const [newPersonName, setNewPersonName] = useState('');

  const profit = calculateProfit(Number(formData.investment), Number(formData.returnAmount));
  const roi = calculateROI(Number(formData.investment), Number(formData.returnAmount));

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalPerson = isNewPerson ? newPersonName : formData.person;
    
    if (!finalPerson || !formData.investment || formData.returnAmount === '') return;

    addBet({
      ...formData,
      person: finalPerson,
      investment: Number(formData.investment),
      returnAmount: Number(formData.returnAmount),
    });

    navigate('/transactions');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Add New Transaction</h1>
        <p className="text-slate-500 mt-1">Enter your bet details below. Profit and ROI are auto-calculated.</p>
      </header>

      <form onSubmit={handleSubmit} className="card space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Person Selection */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <UserPlus className="w-4 h-4" /> Person
            </label>
            {!isNewPerson ? (
              <div className="flex gap-2">
                <select 
                  value={formData.person}
                  onChange={(e) => setFormData({ ...formData, person: e.target.value })}
                  className="input-field"
                >
                  {persons.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
                <button 
                  type="button"
                  onClick={() => setIsNewPerson(true)}
                  className="btn-secondary px-3"
                >
                  New
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter name..." 
                  value={newPersonName}
                  onChange={(e) => setNewPersonName(e.target.value)}
                  className="input-field"
                  autoFocus
                />
                <button 
                  type="button"
                  onClick={() => setIsNewPerson(false)}
                  className="btn-secondary px-3"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Date Selection */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Date
            </label>
            <input 
              type="date" 
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="input-field"
            />
          </div>

          {/* Investment */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Wallet className="w-4 h-4" /> Investment (₹)
            </label>
            <input 
              type="number" 
              placeholder="0.00"
              value={formData.investment}
              onChange={(e) => setFormData({ ...formData, investment: e.target.value })}
              className="input-field"
              required
            />
          </div>

          {/* Return Amount */}
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Banknote className="w-4 h-4" /> Return Amount (₹)
            </label>
            <input 
              type="number" 
              placeholder="0.00"
              value={formData.returnAmount}
              onChange={(e) => setFormData({ ...formData, returnAmount: e.target.value })}
              className="input-field"
              required
            />
          </div>
        </div>

        {/* Auto-calculated Preview */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl grid grid-cols-2 gap-4 border border-dashed border-slate-300 dark:border-slate-700">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Estimated Profit</p>
            <p className={`text-xl font-bold ${profit >= 0 ? 'text-success' : 'text-danger'}`}>
              {profit >= 0 ? '+' : ''}{formatCurrency(profit)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">ROI (%)</p>
            <p className={`text-xl font-bold ${roi >= 0 ? 'text-success' : 'text-danger'}`}>
              {roi.toFixed(2)}%
            </p>
          </div>
        </div>

        <div className="flex gap-4 pt-4">
          <button 
            type="submit"
            className="btn-primary flex-1 py-4 flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" /> Save Transaction
          </button>
          <button 
            type="button"
            onClick={() => navigate(-1)}
            className="btn-secondary py-4 px-6"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEntry;
