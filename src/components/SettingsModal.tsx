import React, { useState } from 'react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  vars: Record<string, string>;
  onSave: (newVars: Record<string, string>) => void;
}

export default function SettingsModal({ isOpen, onClose, vars, onSave }: Props) {
  const [tempVars, setTempVars] = useState(vars);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl w-[400px] shadow-2xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Environment Variables</h2>
        
        <div className="flex flex-col gap-3 mb-6">
          {Object.entries(tempVars).map(([key, value]) => (
            <div key={key} className="flex gap-2">
              <input 
                value={key} 
                className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-gray-100 dark:bg-gray-900 text-xs w-1/3 text-gray-500" 
                disabled 
              />
              <input 
                value={value} 
                onChange={(e) => setTempVars({...tempVars, [key]: e.target.value})}
                // این کلاس text-gray-900 dark:text-white باعث میشه متن همیشه دیده بشه
                className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 flex-1 text-xs text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Value"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose} 
            className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => { onSave(tempVars); onClose(); }} 
            className="px-6 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors font-medium"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}