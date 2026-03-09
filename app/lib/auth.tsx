import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

/**
 * User interface representing an authenticated user
 */
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

/**
 * Authentication state interface
 */
export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

/**
 * Authentication context
 */
const AuthContext = createContext<AuthState | undefined>(undefined);

/**
 * Props for AuthProvider component
 */
interface AuthProviderProps {
  children: ReactNode;
}

/**
 * Mock authentication provider component
 * 
 * This is a simple mock implementation for demonstration purposes.
 * In a real application, this would integrate with a backend authentication service.
 */
export function AuthProvider({ children }: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  // Restore authentication state from localStorage on mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('auth');
    if (storedAuth) {
      try {
        const { isAuthenticated: storedIsAuth, user: storedUser } = JSON.parse(storedAuth);
        setIsAuthenticated(storedIsAuth);
        setUser(storedUser);
      } catch (error) {
        console.error('Failed to restore auth state:', error);
        localStorage.removeItem('auth');
      }
    }
  }, []);

  /**
   * Mock login function
   * Accepts any email/password combination and creates a mock user
   */
  const login = async (email: string, password: string): Promise<void> => {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Create mock user from email
    const mockUser: User = {
      id: '1',
      name: email.split('@')[0],
      email,
    };

    setIsAuthenticated(true);
    setUser(mockUser);

    // Persist to localStorage
    localStorage.setItem('auth', JSON.stringify({
      isAuthenticated: true,
      user: mockUser,
    }));
  };

  /**
   * Logout function
   * Clears authentication state and localStorage
   */
  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('auth');
  };

  const value: AuthState = {
    isAuthenticated,
    user,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Hook to access authentication context
 * 
 * @throws Error if used outside of AuthProvider
 */
export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
