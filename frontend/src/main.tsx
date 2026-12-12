import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './app/App';
import { ErrorBoundary } from './components/shared/ErrorBoundary';
import { ThemeProvider } from './contexts/ThemeProvider';
import './styles/global.css';

const root = document.getElementById('root');
if (!root) throw new Error('Missing application root.');

createRoot(root).render(
  <StrictMode><ErrorBoundary><ThemeProvider><BrowserRouter><App /></BrowserRouter></ThemeProvider></ErrorBoundary></StrictMode>,
);
