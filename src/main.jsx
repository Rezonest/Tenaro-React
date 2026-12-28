import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { LanguageProvider, loadLanguage, readStoredLanguage } from './i18n';
import './fonts.css';
import './index.css';

// Load the visitor's language first so the page never flashes in English.
// On a very slow or failed download the site opens in English and changes over when the text arrives.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
Promise.race([loadLanguage(readStoredLanguage()).catch(() => {}), wait(3000)]).then(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <LanguageProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <App />
        </BrowserRouter>
      </LanguageProvider>
    </StrictMode>
  );
});
