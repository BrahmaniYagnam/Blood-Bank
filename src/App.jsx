import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './Authenticationcontext/Authcontext';
import { ThemeProvider } from './contexts/ThemeContext';
import './index.css';
import AppContent from './pages/AppContent';

/**
  Main App Component
  Sets up routing and global context providers
 */

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;