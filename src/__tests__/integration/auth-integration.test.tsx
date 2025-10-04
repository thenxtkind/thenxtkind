/**
 * Comprehensive integration tests for the refactored authentication system
 */

import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import { WixClientContextProvider, WixClientContext } from '@/context/WixContext';
import { authManager } from '@/lib/auth';
// LoginPage and SignupPage are imported for potential future use
// import LoginPage from '@/app/login/page';
// import SignupPage from '@/app/signup/page';

// Mock Next.js router
const mockPush = jest.fn();
const mockReplace = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

// Mock the auth manager
jest.mock('@/lib/auth', () => ({
  authManager: {
    initialize: jest.fn(),
    login: jest.fn(),
    register: jest.fn(),
    logout: jest.fn(),
    sendPasswordResetEmail: jest.fn(),
    verifyEmail: jest.fn(),
    resendVerificationEmail: jest.fn(),
    loginWithGoogle: jest.fn(),
    getCurrentUser: jest.fn(),
    isLoggedIn: jest.fn(),
    refreshClient: jest.fn(),
  },
  createWixClient: jest.fn(() => ({})),
}));

// Mock GoogleLoginButton
jest.mock('@/components/GoogleLoginButton', () => {
  return function MockGoogleLoginButton({ text = "Continue with Google" }: { text?: string }) {
    return <button data-testid="google-login-btn">{text}</button>;
  };
});

// Test component to access context
const TestComponent = () => {
  const context = React.useContext(WixClientContext);
  if (!context) return <div>No context</div>;
  
  return (
    <div>
      <div data-testid="isLoggedIn">{context.isLoggedIn.toString()}</div>
      <div data-testid="isLoading">{context.isLoading.toString()}</div>
      <div data-testid="user">{context.user ? JSON.stringify(context.user) : 'null'}</div>
      <button 
        data-testid="login-btn" 
        onClick={() => context.login('test@example.com', 'password')}
      >
        Login
      </button>
      <button 
        data-testid="register-btn" 
        onClick={() => context.register('test@example.com', 'password', { firstName: 'Test', lastName: 'User' })}
      >
        Register
      </button>
      <button 
        data-testid="logout-btn" 
        onClick={() => context.logout()}
      >
        Logout
      </button>
      <button 
        data-testid="reset-password-btn" 
        onClick={() => context.sendPasswordResetEmail('test@example.com')}
      >
        Reset Password
      </button>
      <button 
        data-testid="verify-email-btn" 
        onClick={() => context.verifyEmail('123456')}
      >
        Verify Email
      </button>
      <button 
        data-testid="google-login-btn" 
        onClick={() => context.loginWithGoogle()}
      >
        Google Login
      </button>
    </div>
  );
};

describe('Authentication Integration Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (useRouter as jest.Mock).mockReturnValue({
      push: mockPush,
      replace: mockReplace,
    });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('Context Initialization', () => {
    it('should initialize with correct default values', async () => {
      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
        expect(screen.getByTestId('user')).toHaveTextContent('null');
      });

      expect(authManager.initialize).toHaveBeenCalled();
    });

    it('should initialize with authenticated user', async () => {
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
        role: 'member'
      };

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: true,
        user: mockUser
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
        expect(screen.getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
      });
    });

    it('should handle initialization errors gracefully', async () => {
      (authManager.initialize as jest.Mock).mockRejectedValue(new Error('Init error'));

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
        expect(screen.getByTestId('user')).toHaveTextContent('null');
      });
    });
  });

  describe('Login Flow', () => {
    it('should handle successful login', async () => {
      const user = userEvent.setup();
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
        role: 'member'
      };

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock).mockResolvedValue({
        success: true,
        user: mockUser
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(authManager.login).toHaveBeenCalledWith('test@example.com', 'password');
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
        expect(screen.getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
      });
    });

    it('should handle login with email verification required', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock).mockResolvedValue({
        success: false,
        requiresVerification: true,
        error: 'Please verify your email address'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(authManager.login).toHaveBeenCalledWith('test@example.com', 'password');
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });
    });

    it('should handle login failure', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock).mockResolvedValue({
        success: false,
        error: 'Invalid credentials'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(authManager.login).toHaveBeenCalledWith('test@example.com', 'password');
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });
    });
  });

  describe('Registration Flow', () => {
    it('should handle successful registration', async () => {
      const user = userEvent.setup();
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'newuser@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        fullName: 'Jane Smith',
        role: 'member'
      };

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.register as jest.Mock).mockResolvedValue({
        success: true,
        user: mockUser
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('register-btn'));

      await waitFor(() => {
        expect(authManager.register).toHaveBeenCalledWith(
          'test@example.com',
          'password',
          { firstName: 'Test', lastName: 'User' }
        );
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
        expect(screen.getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
      });
    });

    it('should handle registration with existing email', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.register as jest.Mock).mockResolvedValue({
        success: false,
        error: 'Email already exists'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('register-btn'));

      await waitFor(() => {
        expect(authManager.register).toHaveBeenCalled();
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });
    });
  });

  describe('Password Reset Flow', () => {
    it('should handle successful password reset email', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.sendPasswordResetEmail as jest.Mock).mockResolvedValue({
        success: true
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('reset-password-btn'));

      await waitFor(() => {
        expect(authManager.sendPasswordResetEmail).toHaveBeenCalledWith('test@example.com');
      });
    });

    it('should handle password reset error', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.sendPasswordResetEmail as jest.Mock).mockResolvedValue({
        success: false,
        error: 'User not found'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('reset-password-btn'));

      await waitFor(() => {
        expect(authManager.sendPasswordResetEmail).toHaveBeenCalledWith('test@example.com');
      });
    });
  });

  describe('Email Verification Flow', () => {
    it('should handle successful email verification', async () => {
      const user = userEvent.setup();
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
        role: 'member'
      };

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.verifyEmail as jest.Mock).mockResolvedValue({
        success: true,
        user: mockUser
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('verify-email-btn'));

      await waitFor(() => {
        expect(authManager.verifyEmail).toHaveBeenCalledWith('123456');
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
        expect(screen.getByTestId('user')).toHaveTextContent(JSON.stringify(mockUser));
      });
    });

    it('should handle email verification failure', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.verifyEmail as jest.Mock).mockResolvedValue({
        success: false,
        error: 'Invalid verification code'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('verify-email-btn'));

      await waitFor(() => {
        expect(authManager.verifyEmail).toHaveBeenCalledWith('123456');
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });
    });
  });

  describe('Logout Flow', () => {
    it('should handle successful logout', async () => {
      const user = userEvent.setup();
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe'
      };

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: true,
        user: mockUser
      });
      (authManager.logout as jest.Mock).mockResolvedValue(undefined);

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
      });

      await user.click(screen.getByTestId('logout-btn'));

      await waitFor(() => {
        expect(authManager.logout).toHaveBeenCalled();
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
        expect(screen.getByTestId('user')).toHaveTextContent('null');
      });
    });

    it('should handle logout error gracefully', async () => {
      const user = userEvent.setup();
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe'
      };

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: true,
        user: mockUser
      });
      (authManager.logout as jest.Mock).mockRejectedValue(new Error('Logout failed'));

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
      });

      await user.click(screen.getByTestId('logout-btn'));

      await waitFor(() => {
        expect(authManager.logout).toHaveBeenCalled();
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
        expect(screen.getByTestId('user')).toHaveTextContent('null');
      });
    });
  });

  describe('Google OAuth Flow', () => {
    it('should handle Google OAuth login', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.loginWithGoogle as jest.Mock).mockResolvedValue(undefined);

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('google-login-btn'));

      await waitFor(() => {
        expect(authManager.loginWithGoogle).toHaveBeenCalled();
      });
    });
  });

  describe('Loading States', () => {
    it('should show loading state during authentication operations', async () => {
      const user = userEvent.setup();
      let resolveLogin: (value: { success: boolean; user: unknown }) => void;
      const loginPromise = new Promise((resolve) => {
        resolveLogin = resolve;
      });

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock).mockReturnValue(loginPromise);

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });

      await user.click(screen.getByTestId('login-btn'));

      expect(screen.getByTestId('isLoading')).toHaveTextContent('true');

      act(() => {
        resolveLogin!({ success: true, user: null });
      });

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });
    });
  });

  describe('Cross-Tab Synchronization', () => {
    it('should handle storage changes for cross-tab sync', async () => {
      (authManager.initialize as jest.Mock)
        .mockResolvedValueOnce({
          isLoggedIn: false,
          user: null
        })
        .mockResolvedValueOnce({
          isLoggedIn: true,
          user: { _id: 'user-123', loginEmail: 'user@example.com' }
        });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });

      // Simulate storage change (login in another tab)
      act(() => {
        window.dispatchEvent(new StorageEvent('storage', {
          key: 'refreshToken',
          newValue: 'new-token'
        }));
      });

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
      });
    });

    it('should handle cookie changes', async () => {
      (authManager.initialize as jest.Mock)
        .mockResolvedValueOnce({
          isLoggedIn: false,
          user: null
        })
        .mockResolvedValueOnce({
          isLoggedIn: true,
          user: { _id: 'user-123', loginEmail: 'user@example.com' }
        });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });

      // Simulate cookie change
      act(() => {
        window.dispatchEvent(new CustomEvent('cookieChange'));
      });

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
      });
    });
  });

  describe('OAuth Callback Handling', () => {
    it('should handle OAuth callback with code', async () => {
      // Mock URL with OAuth code
      const mockSearchParams = new URLSearchParams('?code=oauth-code&state=test-state');
      Object.defineProperty(window, 'location', {
        value: {
          search: mockSearchParams.toString(),
          pathname: '/',
          origin: 'http://localhost:3000'
        },
        writable: true
      });

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: true,
        user: { _id: 'user-123', loginEmail: 'user@example.com' }
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
      });

      expect(authManager.initialize).toHaveBeenCalled();
    });

    it('should handle OAuth callback with error', async () => {
      // Mock URL with OAuth error
      const mockSearchParams = new URLSearchParams('?error=access_denied&error_description=User+denied+access');
      Object.defineProperty(window, 'location', {
        value: {
          search: mockSearchParams.toString(),
          pathname: '/',
          origin: 'http://localhost:3000'
        },
        writable: true
      });

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });
    });
  });

  describe('Error Recovery', () => {
    it('should recover from authentication errors', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock)
        .mockResolvedValueOnce({ success: false, error: 'Network error' })
        .mockResolvedValueOnce({ 
          success: true, 
          user: { _id: 'user-123', loginEmail: 'user@example.com' } 
        });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      // First attempt - should fail
      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('false');
      });

      // Second attempt - should succeed
      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
      });
    });
  });

  describe('User Data Management', () => {
    it('should refresh user data when requested', async () => {
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe'
      };

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: true,
        user: mockUser
      });
      (authManager.getCurrentUser as jest.Mock).mockResolvedValue({
        ...mockUser,
        firstName: 'John Updated'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(screen.getByTestId('isLoggedIn')).toHaveTextContent('true');
      });

      // Simulate refresh user data call
      const context = React.useContext(WixClientContext);
      if (context) {
        await context.refreshUserData();
      }

      await waitFor(() => {
        expect(authManager.getCurrentUser).toHaveBeenCalled();
      });
    });
  });
});
