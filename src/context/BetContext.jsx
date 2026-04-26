import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStorageData, setStorageData, calculateProfit } from '../lib/utils';

const BetContext = createContext();

export const useBets = () => useContext(BetContext);

export const BetProvider = ({ children }) => {
  const [bets, setBets] = useState([]);
  const [recharges, setRecharges] = useState([]);
  const [persons, setPersons] = useState(['Me']);
  const [activePerson, setActivePerson] = useState('All');
  const [goal, setGoal] = useState(10000); // Default goal

  useEffect(() => {
    setBets(getStorageData('bet_tracker_bets', []));
    setRecharges(getStorageData('bet_tracker_recharges', []));
    setPersons(getStorageData('bet_tracker_persons', ['Me']));
    setGoal(getStorageData('bet_tracker_goal', 10000));
  }, []);

  useEffect(() => {
    setStorageData('bet_tracker_bets', bets);
  }, [bets]);

  useEffect(() => {
    setStorageData('bet_tracker_recharges', recharges);
  }, [recharges]);

  useEffect(() => {
    setStorageData('bet_tracker_persons', persons);
  }, [persons]);

  useEffect(() => {
    setStorageData('bet_tracker_goal', goal);
  }, [goal]);

  const addBet = (bet) => {
    const newBet = {
      ...bet,
      id: Date.now().toString(),
      profit: calculateProfit(bet.investment, bet.returnAmount),
      total: bet.returnAmount,
    };
    setBets([newBet, ...bets]);
    
    if (!persons.includes(bet.person)) {
      setPersons([...persons, bet.person]);
    }
  };

  const addRecharge = (amount) => {
    const newRecharge = {
      id: Date.now().toString(),
      amount: Number(amount),
      date: new Date().toISOString().split('T')[0],
      person: activePerson === 'All' ? 'Me' : activePerson
    };
    setRecharges([newRecharge, ...recharges]);
  };

  const deleteBet = (id) => {
    setBets(bets.filter(bet => bet.id !== id));
  };

  const updateBet = (id, updatedBet) => {
    setBets(bets.map(bet => {
      if (bet.id === id) {
        const profit = calculateProfit(updatedBet.investment, updatedBet.returnAmount);
        return { ...updatedBet, id, profit, total: updatedBet.returnAmount };
      }
      return bet;
    }));
  };

  const filteredBets = activePerson === 'All' 
    ? bets 
    : bets.filter(bet => bet.person === activePerson);

  const filteredRecharges = activePerson === 'All'
    ? recharges
    : recharges.filter(r => r.person === activePerson);

  const stats = {
    totalInvestment: filteredBets.reduce((acc, bet) => acc + (Number(bet.investment) || 0), 0),
    totalProfit: filteredBets.reduce((acc, bet) => acc + (Number(bet.profit) || 0), 0),
    totalReturn: filteredBets.reduce((acc, bet) => acc + (Number(bet.total) || 0), 0),
    totalRecharge: filteredRecharges.reduce((acc, r) => acc + (Number(r.amount) || 0), 0),
    winCount: filteredBets.filter(bet => Number(bet.profit) > 0).length,
    lossCount: filteredBets.filter(bet => Number(bet.profit) < 0).length,
    neutralCount: filteredBets.filter(bet => Number(bet.profit) === 0).length,
    roi: filteredBets.reduce((acc, bet) => acc + (Number(bet.investment) || 0), 0) > 0 
      ? (filteredBets.reduce((acc, bet) => acc + (Number(bet.profit) || 0), 0) / filteredBets.reduce((acc, bet) => acc + (Number(bet.investment) || 0), 0)) * 100 
      : 0
  };

  stats.currentBalance = stats.totalRecharge + stats.totalProfit;

  return (
    <BetContext.Provider value={{ 
      bets, 
      recharges,
      filteredBets, 
      persons, 
      activePerson, 
      setActivePerson, 
      addBet, 
      addRecharge,
      deleteBet, 
      updateBet, 
      stats,
      goal,
      setGoal
    }}>
      {children}
    </BetContext.Provider>
  );
};
