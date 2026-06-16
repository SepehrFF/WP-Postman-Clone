import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { KeyValuePair } from '../interfaces/models';

interface Props {
  pairs: KeyValuePair[];
  onChange: (pairs: KeyValuePair[]) => void;
}

export default function KeyValueEditor({ pairs, onChange }: Props) {
  // افزودن ردیف جدید
  const handleAdd = () => {
    onChange([...pairs, { id: uuidv4(), key: '', value: '', enabled: true }]);
  };

  // حذف یک ردیف
  const handleRemove = (id: string) => {
    onChange(pairs.filter(p => p.id !== id));
  };

  // تغییر مقدار یک ردیف (کلید، مقدار یا وضعیت تیک)
  const handleChange = (id: string, field: keyof KeyValuePair, value: string | boolean) => {
    onChange(pairs.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  return (
    <div className="flex flex-col gap-2">
      {pairs.map((pair) => (
        <div key={pair.id} className="flex items-center gap-2">
          {/* چک‌باکس فعال/غیرفعال بودن */}
          <input
            type="checkbox"
            checked={pair.enabled}
            onChange={(e) => handleChange(pair.id, 'enabled', e.target.checked)}
            className="w-4 h-4 cursor-pointer accent-blue-600"
          />
          
          {/* فیلد Key */}
          <input
            type="text"
            value={pair.key}
            onChange={(e) => handleChange(pair.id, 'key', e.target.value)}
            placeholder="Key"
            className="flex-1 p-2 border rounded text-sm bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          
          {/* فیلد Value */}
          <input
            type="text"
            value={pair.value}
            onChange={(e) => handleChange(pair.id, 'value', e.target.value)}
            placeholder="Value"
            className="flex-1 p-2 border rounded text-sm bg-white dark:bg-gray-800 dark:border-gray-700 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          
          {/* دکمه حذف */}
          <button
            onClick={() => handleRemove(pair.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
            title="حذف"
          >
            🗑️
          </button>
        </div>
      ))}
      
      {/* دکمه افزودن ردیف */}
      <button
        onClick={handleAdd}
        className="mt-2 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:hover:bg-blue-900/30 rounded self-start transition-colors border border-dashed border-blue-300 dark:border-blue-800"
      >
        + Add New Row
      </button>
    </div>
  );
}