import '@fontsource/vazirmatn/400.css';
import '@fontsource/vazirmatn/500.css';
import '@fontsource/vazirmatn/600.css';
import '@fontsource/vazirmatn/700.css';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const rootEl = document.getElementById('root');

if (rootEl) {
  try {
    (window as unknown as { __cgBooted?: boolean }).__cgBooted = true;
    createRoot(rootEl).render(<App />);
  } catch {
    (window as unknown as { __cgBooted?: boolean }).__cgBooted = true;
    rootEl.innerHTML =
      '<div dir="rtl" style="min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:#151123;color:#e7defa;font-family:\'Vazirmatn\',system-ui,sans-serif;padding:24px;text-align:center;">' +
      '<p style="font-size:16px;font-weight:600;">یه مشکل موقت موقع باز کردن سایت پیش اومد.</p>' +
      '<button type="button" onclick="window.location.reload()" style="padding:10px 22px;border-radius:9999px;background:#7652D6;color:#fff;border:none;font-size:14px;cursor:pointer;">تلاش دوباره</button>' +
      '</div>';
  }
}
