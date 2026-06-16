import React, { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { RequestTab } from '../interfaces/models';
import { v4 as uuidv4 } from 'uuid'; // این خط اضافه شد

interface HistoryContextType {
  history: RequestTab[];
  addToHistory: (tab: RequestTab) => void;
  clearHistory: () => void;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export const HistoryProvider = ({ children }: { children: ReactNode }) => {
  const [history, setHistory] = useLocalStorage<RequestTab[]>('postman_history', []);

  const addToHistory = (tab: RequestTab) => {
    if (!tab.url) return;
    
    setHistory(prev => {
      // برای اینکه تاریخچه‌های کاملاً تکراری (یک آدرس و یک متد) پشت سر هم نیفتن
      const filtered = prev.filter(item => !(item.url === tab.url && item.method === tab.method));
      
      // دادن یک آیدی جدید و مستقل به این آیتم تاریخچه
      const newHistoryItem = { ...tab, id: uuidv4() };
      
      // ذخیره در تاریخچه
      return [newHistoryItem, ...filtered].slice(0, 50); 
    });
  };

  const clearHistory = () => setHistory([]);

  return (
    <HistoryContext.Provider value={{ history, addToHistory, clearHistory }}>
      {children}
    </HistoryContext.Provider>
  );
};

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (!context) throw new Error('useHistory must be used within a HistoryProvider');
  return context;
};