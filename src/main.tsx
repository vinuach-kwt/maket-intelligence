import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Gracefully suppress benign sandbox WebSocket or HMR connection state rejections
if (typeof window !== 'undefined') {
  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    const msg = typeof reason === 'string' ? reason : (reason?.message || '');
    if (
      msg.toLowerCase().includes('websocket') || 
      msg.toLowerCase().includes('hmr') || 
      msg.toLowerCase().includes('connection') ||
      msg.toLowerCase().includes('closed without opened')
    ) {
      event.preventDefault();
      console.warn('Suppressed sandbox network WebSocket rejection:', msg);
    }
  });

  window.addEventListener('error', (event) => {
    const msg = event.message || '';
    if (
      msg.toLowerCase().includes('websocket') || 
      msg.toLowerCase().includes('hmr') ||
      msg.toLowerCase().includes('connection') ||
      msg.toLowerCase().includes('closed without opened')
    ) {
      event.preventDefault();
      console.warn('Suppressed sandbox network WebSocket error:', msg);
    }
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
