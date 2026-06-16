import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'

import { TabProvider } from './context/TabContext'
import { HistoryProvider } from './context/HistoryContext'
import { CollectionProvider } from './context/CollectionContext'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <TabProvider>
      <HistoryProvider>
        <CollectionProvider>
          <App />
        </CollectionProvider>
      </HistoryProvider>
    </TabProvider>
  </React.StrictMode>,
)