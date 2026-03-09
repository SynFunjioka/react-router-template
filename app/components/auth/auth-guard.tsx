import { type ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth } from '~/lib/auth';

/**
 * Props for AuthGuard component
 */
export interface AuthGuardProps {
  children: ReactNode;
}

/**
 * AuthGuard component
 * 
 * Protects routes by checking authentication status.
 * Redirects to /auth/login if user is not authenticated.
 * Renders children if user is authenticated.
 * 
 * @example
 * ```tsx
 * <AuthGuard>
 *   <DashboardPage />
 * </AuthGuard>
 * ```
 */
export function AuthGuard({ children }: AuthGuardProps) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login page, preserving the attempted location
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return <>{children}</>;
}
