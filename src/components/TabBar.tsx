import React from 'react';
import { useTabs } from '../context/TabContext';

export default function TabBar() {
  const { tabs, activeTabId, setActiveTabId, addTab, removeTab } = useTabs();

  return (
    <div className="w-full max-w-4xl flex overflow-x-auto bg-gray-200 dark:bg-gray-800/50 rounded-t-lg border border-gray-300 dark:border-gray-700 border-b-0 custom-scrollbar">
      {tabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => setActiveTabId(tab.id)}
          className={`group flex items-center min-w-[150px] max-w-[200px] h-10 px-3 cursor-pointer border-r border-gray-300 dark:border-gray-700 transition-colors relative ${
            activeTabId === tab.id
              ? 'bg-gray-50 dark:bg-gray-900 border-t-2 border-t-blue-500 z-10'
              : 'hover:bg-gray-100 dark:hover:bg-gray-700 border-t-2 border-t-transparent opacity-70 hover:opacity-100'
          }`}
        >
          {/* نمایش متد با رنگ‌های مختلف */}
          <span className={`text-[10px] font-bold mr-2 ${
            tab.method === 'GET' ? 'text-blue-500' : 
            tab.method === 'POST' ? 'text-green-500' : 
            tab.method === 'DELETE' ? 'text-red-500' : 
            'text-yellow-500'
          }`}>
            {tab.method}
          </span>
          
          {/* نمایش آدرس یا عبارت New Request */}
          <span className="flex-1 text-xs truncate text-gray-700 dark:text-gray-300 pointer-events-none">
            {tab.url ? new URL(tab.url.startsWith('http') ? tab.url : `http://${tab.url}`).pathname : 'New Request'}
          </span>
          
          {/* دکمه بستن تب (اگر بیشتر از 1 تب داشته باشیم) */}
          {tabs.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation(); // جلوگیری از کلیک شدن روی خود تب هنگام بستن
                removeTab(tab.id);
              }}
              className="ml-2 text-gray-400 hover:text-red-500 rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              title="بستن تب"
            >
              ×
            </button>
          )}
        </div>
      ))}

      {/* دکمه افزودن تب جدید */}
      <button
        onClick={addTab}
        className="flex items-center justify-center w-10 h-10 text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
        title="تب جدید"
      >
        +
      </button>
    </div>
  );
}