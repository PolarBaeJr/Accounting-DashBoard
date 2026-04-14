import React from 'https://esm.sh/react@18.3.1';
import { createRoot } from 'https://esm.sh/react-dom@18.3.1/client';
import { App } from './App.js';
import { AuthProvider } from './context/AuthContext.js';

createRoot(document.getElementById('root')).render(
  React.createElement(AuthProvider, null, React.createElement(App))
);
