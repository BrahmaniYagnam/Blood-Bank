import Navbar from '../components/Navbar';
import ChatBox from '../components/Chatbox';
import AppRoutes from './AppRoutes';
import { useAuth } from '../Authenticationcontext/useAthu';


 function AppContent() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg transition-colors duration-300">
      <Navbar />
      <AppRoutes />
      {/* Show ChatBox only for authenticated users */}
      {isAuthenticated && <ChatBox />}
    </div>
  );
}

export default AppContent;