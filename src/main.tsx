import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Old links to the first version of the slides open the new presentation.
if (window.location.hash === '#deck' || window.location.hash === '#slides') {
  window.location.replace('/presentation/');
} else {
  createRoot(document.getElementById('root')!).render(<App />);
}
