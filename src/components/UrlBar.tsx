import React, { useState } from 'react';
import { useTabs } from '../context/TabContext';
import { useHistory } from '../context/HistoryContext';
import { useCollections } from '../context/CollectionContext';
import type { HttpMethod } from '../interfaces/models';

const METHODS: HttpMethod[] = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

export default function UrlBar({ envVars }: { envVars: Record<string, string> }) {
  const { tabs, activeTabId, updateTab } = useTabs();
  const { addToHistory } = useHistory();
  const { collections, saveRequestToCollection } = useCollections();
  
  const activeTab = tabs.find(t => t.id === activeTabId);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  if (!activeTab) return null;

  const handleSend = async () => {
    let finalUrl = activeTab.url;
    
    // جایگذاری متغیرها
    Object.keys(envVars).forEach(key => {
      finalUrl = finalUrl.replace(`{{${key}}}`, envVars[key]);
    });

    if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
      setError('آدرس باید حتماً با http:// یا https:// شروع شود');
      return;
    }
    
    setError('');
    setIsLoading(true);
    
    try {
      const urlObj = new URL(finalUrl);
      // اعمال پارامترها با بررسی تیک enabled
      activeTab.queryParams.filter(p => p.enabled && p.key).forEach(p => urlObj.searchParams.append(p.key, p.value));

      // آماده‌سازی هدرها به صورت صحیح برای fetch
      const fetchHeaders: Record<string, string> = {};
      activeTab.headers.filter(h => h.enabled && h.key).forEach(h => {
        fetchHeaders[h.key] = h.value;
      });

      const fetchOptions: RequestInit = {
        method: activeTab.method,
        headers: fetchHeaders,
      };

      if (activeTab.method !== 'GET' && activeTab.body) {
        fetchOptions.body = activeTab.body;
      }

      const res = await fetch(urlObj.toString(), fetchOptions);
      const data = await res.json().catch(() => res.text());

      updateTab(activeTab.id, {
        response: {
          status: res.status,
          statusText: res.statusText,
          time: 0,
          data: typeof data === 'string' ? data : JSON.stringify(data, null, 2)
        }
      });
      addToHistory({ ...activeTab, url: finalUrl });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (collections.length === 0) {
      alert('⚠️ ابتدا یک پوشه در بخش Collections بسازید.');
      return;
    }

    const folderNames = collections.map((c, index) => `${index + 1}- ${c.name}`).join('\n');
    const choice = window.prompt(`در کدام پوشه ذخیره شود؟ شماره آن را وارد کنید:\n\n${folderNames}`, '1');
    
    if (choice === null) return;
    
    const index = parseInt(choice) - 1;
    if (isNaN(index) || index < 0 || index >= collections.length) {
      alert('❌ شماره پوشه نامعتبر است!');
      return;
    }

    const targetCollection = collections[index];
    const requestName = window.prompt(`نام درخواست در پوشه "${targetCollection.name}":`, activeTab.title || 'New Request');
    
    if (requestName) {
      saveRequestToCollection(targetCollection.id, { ...activeTab, title: requestName });
      alert(`✅ درخواست در "${targetCollection.name}" ذخیره شد.`);
    }
  };

  return (
    <div className="w-full max-w-4xl flex flex-col gap-2 mb-6">
      <div className="flex w-full gap-2">
        <select 
          value={activeTab.method} 
          onChange={(e) => updateTab(activeTab.id, { method: e.target.value as HttpMethod })} 
          className="p-2 border rounded bg-gray-50 dark:bg-gray-800 font-bold w-28"
        >
          {METHODS.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
        
        <input 
          type="text" 
          value={activeTab.url} 
          onChange={(e) => updateTab(activeTab.id, { url: e.target.value })} 
          placeholder="https://api.example.com"
          className="flex-1 p-2 border rounded bg-gray-50 dark:bg-gray-800" 
        />

        <button 
          onClick={handleSave} 
          className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-4 py-2 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium min-w-[80px]"
        >
          Save
        </button>

        <button 
          onClick={() => updateTab(activeTab.id, { url: '', queryParams: [], headers: [], body: '', response: null })}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors font-medium min-w-[80px]"
        >
          Clear
        </button>

        <button 
          onClick={handleSend} 
          disabled={isLoading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors font-medium disabled:opacity-50 min-w-[100px]"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
      
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}