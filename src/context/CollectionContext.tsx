import React, { createContext, useContext, type ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Collection, RequestTab } from '../interfaces/models';

interface CollectionContextType {
  collections: Collection[];
  createCollection: (name: string) => void;
  deleteCollection: (id: string) => void;
  saveRequestToCollection: (collectionId: string, request: RequestTab) => void;
  deleteRequestFromCollection: (collectionId: string, requestId: string) => void;
}

const CollectionContext = createContext<CollectionContextType | undefined>(undefined);

export const CollectionProvider = ({ children }: { children: ReactNode }) => {
  // ذخیره کالکشن‌ها در حافظه محلی مرورگر (یه پوشه پیش‌فرض هم براش می‌سازیم)
  const [collections, setCollections] = useLocalStorage<Collection[]>('postman_collections', [
    { id: uuidv4(), name: 'My First Collection', requests: [] }
  ]);

  // تابع ساخت پوشه جدید
  const createCollection = (name: string) => {
    setCollections([...collections, { id: uuidv4(), name, requests: [] }]);
  };

  // تابع حذف یک پوشه
  const deleteCollection = (id: string) => {
    setCollections(collections.filter(c => c.id !== id));
  };

  // تابع ذخیره یک درخواست در یک پوشه خاص
  const saveRequestToCollection = (collectionId: string, request: RequestTab) => {
    setCollections(collections.map(c => {
      if (c.id === collectionId) {
        // برای اینکه درخواست‌های ذخیره‌شده با تب‌های فعال قاطی نشن، یه آیدی جدید بهشون می‌دیم
        const savedRequest = { ...request, id: uuidv4() };
        return { ...c, requests: [...c.requests, savedRequest] };
      }
      return c;
    }));
  };

  // تابع حذف یک درخواست از یک پوشه
  const deleteRequestFromCollection = (collectionId: string, requestId: string) => {
    setCollections(collections.map(c => {
      if (c.id === collectionId) {
        return { ...c, requests: c.requests.filter(r => r.id !== requestId) };
      }
      return c;
    }));
  };

  return (
    <CollectionContext.Provider value={{ collections, createCollection, deleteCollection, saveRequestToCollection, deleteRequestFromCollection }}>
      {children}
    </CollectionContext.Provider>
  );
};

export const useCollections = () => {
  const context = useContext(CollectionContext);
  if (!context) throw new Error('useCollections must be used within a CollectionProvider');
  return context;
};