import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import LoadingScreen from './components/LoadingScreen';

// This function is needed so that useAuth is used within an AuthProvider
const Content = () => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading)
    return <LoadingScreen />

  if (!isAuthenticated)
    return <Login />

  return <Dashboard />

}

const App = () => {
  return (
    <AuthProvider>
      <Content />
    </AuthProvider>
  );
}

export default App;