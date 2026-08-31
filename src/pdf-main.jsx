import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import PdfPage from './components/PdfPage';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PdfPage />
  </StrictMode>
);
