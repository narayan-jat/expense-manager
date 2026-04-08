import './App.css';
import './finlogger-ui.css';
import { AppContextProvider } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import AppContent from './AppContent';

function App() {
  return (
    <ErrorBoundary>
      <AppContextProvider>
        <AppContent />
      </AppContextProvider>
    </ErrorBoundary>
  );
}

export default App;
