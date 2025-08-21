import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// I did not use React StrictMode to avoid double re-rendering
createRoot(document.getElementById('root')).render(<App />);
