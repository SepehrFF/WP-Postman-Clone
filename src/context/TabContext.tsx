import React, { createContext, useContext, useState, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { RequestTab } from '../interfaces/models';

interface TabContextType {
  tabs: RequestTab[];
  activeTabId: string;
  setActiveTabId: (id: string) => void;
  addTab: () => void;
  updateTab: (id: string, updates: Partial<RequestTab>) => void;
  removeTab: (id: string) => void;
}

const TabContext = createContext<TabContextType | undefined>(undefined);

export const TabProvider = ({ children }: { children: ReactNode }) => {
  const [tabs, setTabs] = useLocalStorage<RequestTab[]>('postman_tabs', [
    {
      id: uuidv4(),
      title: 'New Request',
      url: '',
      method: 'GET',
      queryParams: [],
      headers: [],
      body: '',
      response: null // مقدار اینجا به null تغییر کرد
    }
  ]);

  const [activeTabId, setActiveTabId] = useState<string>(tabs[0]?.id || '');

  const addTab = () => {
    const newTab: RequestTab = {
      id: uuidv4(),
      title: 'New Request',
      url: '',
      method: 'GET',
      queryParams: [],
      headers: [],
      body: '',
      response: null // مقدار اینجا هم به null تغییر کرد
    };
    setTabs([...tabs, newTab]);
    setActiveTabId(newTab.id);
  };

  const updateTab = (id: string, updates: Partial<RequestTab>) => {
    setTabs(tabs.map(tab => tab.id === id ? { ...tab, ...updates } : tab));
  };

  const removeTab = (id: string) => {
    if (tabs.length <= 1) return;
    const newTabs = tabs.filter(t => t.id !== id);
    setTabs(newTabs);
    if (activeTabId === id) {
      setActiveTabId(newTabs[0].id);
    }
  };

  return (
    <TabContext.Provider value={{ tabs, activeTabId, setActiveTabId, addTab, updateTab, removeTab }}>
      {children}
    </TabContext.Provider>
  );
};

export const useTabs = () => {
  const context = useContext(TabContext);
  if (!context) throw new Error('useTabs must be used within a TabProvider');
  return context;
};