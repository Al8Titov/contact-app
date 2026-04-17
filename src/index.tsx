import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.scss';
import {MainApp} from './apps/MainApp';
import {StoreProvider} from './store';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <StoreProvider>
      <MainApp />
    </StoreProvider>
  </React.StrictMode>
);
