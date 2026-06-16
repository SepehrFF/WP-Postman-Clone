import React from 'react';
import { useTabs } from '../context/TabContext';

export default function ResponsePanel() {
  const { tabs, activeTabId, updateTab } = useTabs();
  const activeTab = tabs.find(t => t.id === activeTabId);

  // اگر جوابی نبود، همون کادر خالی عکس وایرفریم رو نشون بده
  if (!activeTab || !activeTab.response) {
    return (
      <div className="w-full max-w-4xl border border-gray-300 dark:border-gray-700 rounded-lg flex-1 min-h-[200px] flex items-center justify-center bg-gray-50 dark:bg-gray-800/50 mt-4 mb-6">
        <span className="text-gray-400 font-bold tracking-widest text-sm">RESPONSE</span>
      </div>
    );
  }

  const { status, statusText, time, data } = activeTab.response;
  const isSuccess = status >= 200 && status < 300;

  // تابع کپی کردن دیتای خروجی
  const handleCopy = () => {
    navigator.clipboard.writeText(data);
    alert('✅ خروجی در کلیپ‌بورد کپی شد!');
  };

  // تابع پاک کردن خروجی
  const handleClear = () => {
    updateTab(activeTab.id, { response: null });
  };

  return (
    <div className="w-full max-w-4xl flex flex-col border border-gray-300 dark:border-gray-700 rounded-lg flex-1 min-h-[200px] bg-white dark:bg-gray-800 overflow-hidden mt-4 mb-6">
      {/* هدر خروجی (شامل Status و دکمه‌ها) */}
      <div className="flex items-center justify-between p-3 border-b border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900">
        <div className="flex gap-4 text-sm font-bold">
          <span className={isSuccess ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
            Status: {status === 0 ? 'Error' : `${status} ${statusText}`}
          </span>
          <span className="text-blue-600 dark:text-blue-400">Time: {time} ms</span>
        </div>
        <div className="flex gap-2">
          <button onClick={handleCopy} className="text-xs bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 px-3 py-1.5 rounded transition-colors font-medium">
            Copy
          </button>
          <button onClick={handleClear} className="text-xs bg-red-50 text-red-600 border border-red-200 dark:border-red-900/50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 px-3 py-1.5 rounded transition-colors font-medium">
            Clear
          </button>
        </div>
      </div>
      
      {/* بدنه خروجی */}
      <div className="p-4 overflow-auto flex-1 text-sm font-mono whitespace-pre-wrap text-left text-gray-800 dark:text-gray-200" dir="ltr">
        {data}
      </div>
    </div>
  );
}