import React, { useState } from 'react';
import { useHistory } from '../context/HistoryContext';
import { useCollections } from '../context/CollectionContext';
import { useTabs } from '../context/TabContext';

export default function Sidebar() {
  const { history, clearHistory } = useHistory();
  const { collections, createCollection, deleteCollection, deleteRequestFromCollection } = useCollections();
  const { activeTabId, updateTab } = useTabs();
  
  const [activeView, setActiveView] = useState<'collections' | 'history'>('collections');
  const [newCollectionName, setNewCollectionName] = useState('');

  const handleRestore = (item: any) => {
    if (!activeTabId) return;
    updateTab(activeTabId, {
      title: item.title || 'New Request',
      url: item.url,
      method: item.method,
      queryParams: item.queryParams || [],
      headers: item.headers || [],
      body: item.body || ''
    });
  };

  const handleCreateCollection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollectionName.trim()) return;
    createCollection(newCollectionName.trim());
    setNewCollectionName('');
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 w-full select-none">
      
      <div className="flex border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <button 
          onClick={() => setActiveView('collections')} 
          className={`flex-1 py-3 text-sm font-bold transition-colors ${activeView === 'collections' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
        >
          Collections
        </button>
        <button 
          onClick={() => setActiveView('history')} 
          className={`flex-1 py-3 text-sm font-bold transition-colors ${activeView === 'history' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
        >
          History
        </button>
      </div>
      
      <div className="flex-1 overflow-auto p-2">
        {activeView === 'history' && (
          <div>
            {history.length > 0 && (
              <button onClick={clearHistory} className="text-xs text-red-500 hover:text-red-700 w-full text-right mb-2 pr-2 font-medium">Clear All</button>
            )}
            {history.length === 0 ? (
              <p className="text-xs text-gray-500 text-center mt-4">تاریخچه‌ای وجود ندارد</p>
            ) : (
              history.map((item, index) => (
                <div key={index} onClick={() => handleRestore(item)} className="flex items-center gap-2 p-2 mb-1 border border-transparent hover:bg-gray-100 dark:hover:bg-gray-700 rounded cursor-pointer transition-colors">
                  <span className={`text-[10px] font-bold ${item.method === 'GET' ? 'text-blue-500' : item.method === 'POST' ? 'text-green-500' : 'text-red-500'}`}>
                    {item.method}
                  </span>
                  <span className="text-xs truncate text-gray-700 dark:text-gray-300">{item.url || '(No URL)'}</span>
                </div>
              ))
            )}
          </div>
        )}

        {activeView === 'collections' && (
          <div>
            <div className="flex gap-2 mb-4 px-1">
              <button 
                onClick={() => {
                  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(collections));
                  const a = document.createElement('a');
                  a.href = dataStr;
                  a.download = "collections.json";
                  a.click();
                }}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-[10px] py-1.5 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Export
              </button>
              <button 
                onClick={() => {
                  const input = document.createElement('input');
                  input.type = 'file';
                  input.accept = ".json";
                  input.onchange = (e: any) => {
                    const file = e.target.files[0];
                    const reader = new FileReader();
                    reader.onload = (event: any) => {
                      try {
                        const parsedData = JSON.parse(event.target.result);
                        // استفاده از کلید صحیح postman_collections
                        localStorage.setItem('postman_collections', JSON.stringify(parsedData));
                        window.location.reload();
                      } catch (err) {
                        alert("فایل معتبر نیست!");
                      }
                    };
                    reader.readAsText(file);
                  };
                  input.click();
                }}
                className="flex-1 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-[10px] py-1.5 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                Import
              </button>
            </div>

            <form onSubmit={handleCreateCollection} className="flex gap-1 mb-4 p-1">
              <input 
                type="text" 
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                placeholder="نام پوشه جدید..." 
                className="flex-1 text-xs p-1.5 border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button type="submit" className="bg-blue-600 text-white text-xs px-2.5 py-1.5 rounded hover:bg-blue-700 font-bold">+</button>
            </form>

            {collections.map(collection => (
              <div key={collection.id} className="mb-3 border border-gray-100 dark:border-gray-700/50 rounded p-1 bg-gray-50/50 dark:bg-gray-800/30">
                <div className="group font-bold text-xs p-2 text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-800/80 rounded flex items-center justify-between">
                  <span className="truncate">📁 {collection.name}</span>
                  <button onClick={() => deleteCollection(collection.id)} className="text-gray-400 hover:text-red-500 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">❌</button>
                </div>
                <div className="mt-1 flex flex-col gap-0.5">
                  {collection.requests.map(req => (
                    <div key={req.id} onClick={() => handleRestore(req)} className="group flex items-center justify-between gap-2 pl-6 pr-2 py-1.5 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                      <span className="text-xs truncate text-gray-700 dark:text-gray-300 font-medium">{req.title}</span>
                      <button onClick={(e) => { e.stopPropagation(); deleteRequestFromCollection(collection.id, req.id); }} className="text-gray-400 hover:text-red-500 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity">🗑️</button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}