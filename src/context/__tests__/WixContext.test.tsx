import React from 'react';
import { render, screen, waitFor, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { WixClientContextProvider, WixClientContext } from '../WixContext';
import Cookies from 'js-cookie';
// import { createClient } from '@wix/sdk'; // Unused - using mocked version below

// Mock js-cookie
jest.mock('js-cookie', () => ({
  get: jest.fn(),
  set: jest.fn(),
  remove: jest.fn(),
}));

// Mock Wix SDK
jest.mock('@wix/sdk', () => {
  const mockClient = {
    auth: {
      loggedIn: jest.fn(),
      login: jest.fn(),
      register: jest.fn(),
      logout: jest.fn(),
      sendPasswordResetEmail: jest.fn(),
      processVerification: jest.fn(),
      getTokens: jest.fn(),
    },
    members: {
      getCurrentMember: jest.fn(),
    },
  };
  
  return {
    createClient: jest.fn(() => mockClient),
    OAuthStrategy: jest.fn(),
  };
});

// Get reference to the mocked client
import { createClient as mockCreateClient } from '@wix/sdk';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mockWixClient = mockCreateClient({} as any) as any;

// Mock Next.js router
const mockPush = jest.fn();
const mockReplace = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
  }),
}));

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
    </div>
  );
};

describe('WixClientContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (Cookies.get as jest.Mock).mockReturnValue(null);
    mockWixClient.auth.loggedIn.mockReturnValue(false);
    mockWixClient.auth.getTokens.mockResolvedValue({ refreshToken: 'mock-token' });
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  describe('Initial State', () => {
    it('should initialize with correct default values', async () => {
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

    it('should check authentication state on mount', async () => {
      mockWixClient.auth.loggedIn.mockReturnValue(true);
      mockWixClient.members.getCurrentMember.mockResolvedValue({
        member: { _id: '123', loginEmail: 'test@example.com' }
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await waitFor(() => {
        expect(mockWixClient.auth.loggedIn).toHaveBeenCalled();
        expect(mockWixClient.members.getCurrentMember).toHaveBeenCalled();
      });
    });
  });

  describe('Login Functionality', () => {
    it('should handle successful login', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.login.mockResolvedValue({ loginState: 'SUCCESS' });
      mockWixClient.auth.loggedIn.mockReturnValue(true);
      mockWixClient.members.getCurrentMember.mockResolvedValue({
        member: { _id: '123', loginEmail: 'test@example.com' }
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.login).toHaveBeenCalledWith({
          email: 'test@example.com',
          password: 'password'
        });
        expect(Cookies.set).toHaveBeenCalled();
      });
    });

    it('should handle login with email verification required', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.login.mockResolvedValue({ 
        loginState: 'EMAIL_VERIFICATION_REQUIRED' 
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.login).toHaveBeenCalled();
        expect(Cookies.set).not.toHaveBeenCalled();
      });
    });

    it('should handle login failure', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.login.mockResolvedValue({ 
        loginState: 'FAILURE',
        errorCode: 'invalidEmail'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.login).toHaveBeenCalled();
        expect(Cookies.set).not.toHaveBeenCalled();
      });
    });

    it('should handle login network error', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.login.mockRejectedValue(new Error('Network error'));

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.login).toHaveBeenCalled();
      });
    });
  });

  describe('Registration Functionality', () => {
    it('should handle successful registration', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.register.mockResolvedValue({ loginState: 'SUCCESS' });
      mockWixClient.auth.loggedIn.mockReturnValue(true);
      mockWixClient.members.getCurrentMember.mockResolvedValue({
        member: { _id: '123', loginEmail: 'test@example.com' }
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('register-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.register).toHaveBeenCalledWith({
          email: 'test@example.com',
          password: 'password',
          profile: { firstName: 'Test', lastName: 'User' }
        });
        expect(Cookies.set).toHaveBeenCalled();
      });
    });

    it('should handle registration with existing email', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.register.mockResolvedValue({ 
        loginState: 'FAILURE',
        errorCode: 'emailAlreadyExists'
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('register-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.register).toHaveBeenCalled();
        expect(Cookies.set).not.toHaveBeenCalled();
      });
    });
  });

  describe('Password Reset Functionality', () => {
    it('should handle successful password reset email', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.sendPasswordResetEmail.mockResolvedValue({});

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('reset-password-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.sendPasswordResetEmail).toHaveBeenCalledWith(
          'test@example.com',
          expect.any(String)
        );
      });
    });

    it('should handle password reset error', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.sendPasswordResetEmail.mockRejectedValue(
        new Error('User not found')
      );

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('reset-password-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.sendPasswordResetEmail).toHaveBeenCalled();
      });
    });
  });

  describe('Email Verification Functionality', () => {
    it('should handle successful email verification', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.processVerification.mockResolvedValue({ 
        loginState: 'SUCCESS' 
      });
      mockWixClient.auth.loggedIn.mockReturnValue(true);
      mockWixClient.members.getCurrentMember.mockResolvedValue({
        member: { _id: '123', loginEmail: 'test@example.com' }
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('verify-email-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.processVerification).toHaveBeenCalledWith({
          verificationCode: '123456'
        });
      });
    });

    it('should handle email verification failure', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.processVerification.mockResolvedValue({ 
        loginState: 'FAILURE' 
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('verify-email-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.processVerification).toHaveBeenCalled();
      });
    });
  });

  describe('Logout Functionality', () => {
    it('should handle successful logout', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.logout.mockResolvedValue({});

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('logout-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.logout).toHaveBeenCalled();
        expect(Cookies.remove).toHaveBeenCalled();
      });
    });

    it('should handle logout error gracefully', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.logout.mockRejectedValue(new Error('Logout failed'));

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('logout-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.logout).toHaveBeenCalled();
        expect(Cookies.remove).toHaveBeenCalled();
      });
    });
  });

  describe('Token Management', () => {
    it('should persist tokens on successful authentication', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.login.mockResolvedValue({ loginState: 'SUCCESS' });
      mockWixClient.auth.getTokens.mockResolvedValue({ 
        refreshToken: { value: 'mock-refresh-token' } 
      });

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(Cookies.set).toHaveBeenCalledWith(
          'refreshToken',
          JSON.stringify({ value: 'mock-refresh-token' }),
          expect.objectContaining({
            expires: 30,
            path: '/',
            secure: false,
            sameSite: 'lax'
          })
        );
      });
    });

    it('should handle token persistence errors gracefully', async () => {
      const user = userEvent.setup();
      mockWixClient.auth.login.mockResolvedValue({ loginState: 'SUCCESS' });
      mockWixClient.auth.getTokens.mockRejectedValue(new Error('Token error'));

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      await waitFor(() => {
        expect(mockWixClient.auth.login).toHaveBeenCalled();
        expect(Cookies.set).not.toHaveBeenCalled();
      });
    });
  });

  describe('Loading States', () => {
    it('should show loading state during authentication', async () => {
      const user = userEvent.setup();
      let resolveLogin: (value: { loginState: string }) => void;
      const loginPromise = new Promise((resolve) => {
        resolveLogin = resolve;
      });
      mockWixClient.auth.login.mockReturnValue(loginPromise);

      render(
        <WixClientContextProvider>
          <TestComponent />
        </WixClientContextProvider>
      );

      await user.click(screen.getByTestId('login-btn'));

      expect(screen.getByTestId('isLoading')).toHaveTextContent('true');

      act(() => {
        resolveLogin!({ loginState: 'SUCCESS' });
      });

      await waitFor(() => {
        expect(screen.getByTestId('isLoading')).toHaveTextContent('false');
      });
    });
  });
});
