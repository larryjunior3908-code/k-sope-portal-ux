import { AuthProvider, useAuth } from '@/hooks/useAuth';
import { Login } from '@/components/auth/Login';
import { Dashboard } from '@/components/layout/Dashboard';
import { Toaster } from '@/components/ui/sonner';

function AppContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {user ? <Dashboard /> : <Login />}
      <Toaster position="top-center" />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;