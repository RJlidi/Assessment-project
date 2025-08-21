import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error('useAuth must be used within an AuthProvider');

  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  // The first thing to do is to check for an existing token 
  // AND user to use. In the case of an expired token, the user will be simply logged out
  useEffect(() => {
    const initializeAuth = () => {
      const accessTokenLocal = localStorage.getItem('accessToken');
      const userLocal = localStorage.getItem('user');

      if (accessTokenLocal && userLocal) {
        try {
          const parsedUser = JSON.parse(userLocal);
          setAccessToken(accessTokenLocal);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Error parsing stored user data:', error);
          localStorage.removeItem('accessToken');
          localStorage.removeItem('user');
        }
      }

      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = async (credentials) => {
    try {
      // The skipRefresh option I added to the config is to differentiate between the 
      // case of a user failing login (and therefore shall remain on the same page)
      // and the case of a user performing any other operation
      const response = await api.post('/auth/login', credentials, { skipRefresh: true });
      const {
        accessToken: newAccessToken,
        user: userData
      } = response.data;

      localStorage.setItem('accessToken', newAccessToken);
      localStorage.setItem('user', JSON.stringify(userData));

      setAccessToken(newAccessToken);
      setUser(userData);
      setIsAuthenticated(true);

      return { success: true, data: response.data };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || 'Login failed' // Just in case somehow there was no error message
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('user');

    setAccessToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  const value = {
    user,
    accessToken,
    isAuthenticated,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};