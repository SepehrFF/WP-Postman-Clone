import React, { useState } from 'react';
import { useTabs } from '../context/TabContext';
import KeyValueEditor from './KeyValueEditor';

export default function RequestConfig() {
  const { tabs, activeTabId, updateTab } = useTabs();
  const activeTab = tabs.find(t => t.id === activeTabId);
  
  const [activeConfigTab, setActiveConfigTab] = useState<'params' | 'headers' | 'body'>('params');

  if (!activeTab) return null;

  return (
    <div className="w-full max-w-4xl flex flex-col flex-1 border border-gray-200 dark:border-gray-700 rounded-md overflow-hidden mb-6">
      
      {/* هدرِ تب‌ها */}
      <div className="flex bg-gray-100 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setActiveConfigTab('params')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${activeConfigTab === 'params' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400 bg-white dark:bg-gray-900' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
        >
          Params
        </button>
        <button
          onClick={() => setActiveConfigTab('headers')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${activeConfigTab === 'headers' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400 bg-white dark:bg-gray-900' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
        >
          Headers
        </button>
        <button
          onClick={() => setActiveConfigTab('body')}
          className={`px-4 py-2 text-sm font-medium transition-colors ${activeConfigTab === 'body' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400 bg-white dark:bg-gray-900' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
        >
          Body
        </button>
      </div>

      {/* محتوای تب‌ها */}
      <div className="p-4 flex-1 bg-white dark:bg-gray-900 overflow-auto min-h-[200px]">
        
        {activeConfigTab === 'params' && (
          <div>
            <p className="text-gray-500 dark:text-gray-400 mb-3 text-sm font-medium">Query Parameters</p>
            <KeyValueEditor 
              pairs={activeTab.queryParams} 
              onChange={(newPairs) => updateTab(activeTab.id, { queryParams: newPairs })} 
            />
          </div>
        )}

        {activeConfigTab === 'headers' && (
          <div>
            <p className="text-gray-500 dark:text-gray-400 mb-3 text-sm font-medium">Headers</p>
            <KeyValueEditor 
              pairs={activeTab.headers} 
              onChange={(newPairs) => updateTab(activeTab.id, { headers: newPairs })} 
            />
          </div>
        )}

        {activeConfigTab === 'body' && (
          <textarea
            value={activeTab.body}
            onChange={(e) => updateTab(activeTab.id, { body: e.target.value })}
            className="w-full h-full min-h-[150px] p-3 border rounded font-mono text-sm bg-gray-50 dark:bg-gray-800 dark:border-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
            placeholder="{\n  &#34;key&#34;: &#34;value&#34;\n}"
            spellCheck="false"
          />
        )}
      </div>
      
    </div>
  );
}