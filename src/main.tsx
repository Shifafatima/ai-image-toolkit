import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { preloadRoute } from './routes';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    {/* v7_startTransition: the old page stays up while the next one's code loads. */}
    <BrowserRouter future={{ v7_startTransition: true }}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Some servers answer unknown or slash-less addresses with the home page's HTML.
// It must not be hydrated as another page: clear it and render normally.
if (root.hasAttribute('data-prerendered') && window.location.pathname !== '/') {
  root.removeAttribute('data-prerendered');
  root.replaceChildren();
}

if (root.hasAttribute('data-prerendered')) {
  // The home page's HTML is already on screen: only attach the behaviour to it.
  ReactDOM.hydrateRoot(root, app);
  booted();
} else {
  // Have the page's own code ready first, so it appears in one go. If that
  // fails, render anyway: lazyWithRetry tries again and can show an error.
  preloadRoute(window.location.pathname)
    .catch(() => {})
    .then(() => {
      ReactDOM.createRoot(root).render(app);
      booted();
    });
}

// Tell the boot guard in index.html that the app started, so it won't reload
// or show its "didn't finish loading" message, and reset its retry counter.
function booted() {
  window.__lumacutBooted = true;
  document.documentElement.classList.add('app-ready'); // hides the loader badge
  document.documentElement.classList.remove('boot-failed');
  document.getElementById('boot-fallback')?.remove();
  try {
    sessionStorage.removeItem('lumacut-boot-retry');
  } catch {
    /* storage blocked: nothing to reset */
  }
}
