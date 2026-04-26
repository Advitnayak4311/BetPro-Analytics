import React from 'react';
import { Bell, Search, User, Moon, Sun } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useBets } from '../context/BetContext';

const Navbar = ({ darkMode, setDarkMode }) => {
  const { user } = useAuth();
  const { persons, activePerson, setActivePerson } = useBets();

  return (
    <nav className="h-20 glass border-b border-slate-200/50 flex items-center justify-between px-8 sticky top-0 z-40 backdrop-blur-xl">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search analytics..." 
            className="pl-10 pr-4 py-2 bg-slate-100/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-primary-500 transition-all w-64 text-sm"
          />
        </div>
        
        <select 
          value={activePerson}
          onChange={(e) => setActivePerson(e.target.value)}
          className="bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-primary-500"
        >
          <option value="All">All Persons</option>
          {persons.map(p => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-600" />}
        </button>
        
        <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-700">
          <div className="text-right">
            <p className="text-sm font-semibold text-slate-800 dark:text-white">{user?.name || 'Guest User'}</p>
            <p className="text-xs text-slate-500">Premium Plan</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-tr from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-white font-bold shadow-lg">
            {user?.name?.[0] || <User className="w-5 h-5" />}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
