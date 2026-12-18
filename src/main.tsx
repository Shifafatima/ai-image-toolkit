import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);

// Tell the boot guard in index.html that the app started, so it won't reload
// or show its "didn't finish loading" message, and reset its retry counter.
window.__lumacutBooted = true;
document.documentElement.classList.remove('boot-failed');
document.getElementById('boot-fallback')?.remove();
try {
  sessionStorage.removeItem('lumacut-boot-retry');
} catch {
  /* storage blocked: nothing to reset */
}
