import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import App from './app/App.jsx';
import { store } from './app/store.js';
import './styles/index.css';
import InstallPrompt from './components/InstallPrompt.jsx';

const client = new QueryClient();

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <App />
        <ToastContainer />
        <InstallPrompt />
      </BrowserRouter>
    </QueryClientProvider>
  </Provider>
);