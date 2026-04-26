import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { BetProvider } from './context/BetContext';
import MainLayout from './components/MainLayout';
import Dashboard from './pages/Dashboard';
import AddEntry from './pages/AddEntry';
import Transactions from './pages/Transactions';
import Reports from './pages/Reports';
import Calculator from './pages/Calculator';
import Insights from './pages/Insights';
import Login from './pages/Login';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) return (
    <div className="h-screen w-screen flex items-center justify-center bg-slate-950">
      <div className="w-12 h-12 border-4 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );
  
  if (!user) return <Navigate to="/login" />;
  
  return <MainLayout>{children}</MainLayout>;
};

const App = () => {
  return (
    <AuthProvider>
      <BetProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/" element={
              <ProtectedRoute><Dashboard /></ProtectedRoute>
            } />
            
            <Route path="/add" element={
              <ProtectedRoute><AddEntry /></ProtectedRoute>
            } />
            
            <Route path="/transactions" element={
              <ProtectedRoute><Transactions /></ProtectedRoute>
            } />
            
            <Route path="/reports" element={
              <ProtectedRoute><Reports /></ProtectedRoute>
            } />
            
            <Route path="/calculator" element={
              <ProtectedRoute><Calculator /></ProtectedRoute>
            } />
            
            <Route path="/insights" element={
              <ProtectedRoute><Insights /></ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </BrowserRouter>
      </BetProvider>
    </AuthProvider>
  );
};

export default App;
