import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import LoginPage from '../page';
import { WixClientContextProvider } from '@/context/WixContext';

// Mock Next.js router
const mockPush = jest.fn();
const mockReplace = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: jest.fn(),
}));

// Mock the Wix context
const mockLogin = jest.fn();
const mockSendPasswordResetEmail = jest.fn();
const mockVerifyEmail = jest.fn();
const mockResendVerificationEmail = jest.fn();

jest.mock('@/hooks/useWixClientContext', () => ({
  useWixClient: () => ({
    isLoggedIn: false,
    isLoading: false,
    user: null,
    login: mockLogin,
    sendPasswordResetEmail: mockSendPasswordResetEmail,
    verifyEmail: mockVerifyEmail,
    resendVerificationEmail: mockResendVerificationEmail,
  }),
}));

// Mock GoogleLoginButton
jest.mock('@/components/GoogleLoginButton', () => {
  return function MockGoogleLoginButton({ text = "Continue with Google" }: { text?: string }) {
    return <button data-testid="google-login-btn">{text}</button>;
  };
});

describe('LoginPage', () => {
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

  describe('Initial Render', () => {
    it('should render login form with all required elements', () => {
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      expect(screen.getByText('Welcome Back')).toBeInTheDocument();
      expect(screen.getByText('Sign in to your account to continue')).toBeInTheDocument();
      expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
      expect(screen.getByLabelText('Password')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
      expect(screen.getByTestId('google-login-btn')).toBeInTheDocument();
    });

    it('should show navigation links', () => {
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      expect(screen.getByText("Don't have an account? Sign up")).toBeInTheDocument();
      expect(screen.getByText('Forgot Password?')).toBeInTheDocument();
    });

    it('should display hero section on desktop', () => {
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      expect(screen.getByText((content, element) => {
        return element?.textContent === 'Welcome to NXTKIND';
      })).toBeInTheDocument();
      expect(screen.getByText('Track your nutrition goals')).toBeInTheDocument();
      expect(screen.getByText('Access exclusive content')).toBeInTheDocument();
      expect(screen.getByText('Manage your orders')).toBeInTheDocument();
    });
  });

  describe('Form Interactions', () => {
    it('should allow user to enter email and password', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');

      expect(emailInput).toHaveValue('test@example.com');
      expect(passwordInput).toHaveValue('password123');
    });

    it('should toggle password visibility', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const passwordInput = screen.getByLabelText('Password');
      const toggleButton = passwordInput.parentElement?.querySelector('button');

      expect(passwordInput).toHaveAttribute('type', 'password');

      await user.click(toggleButton!);
      expect(passwordInput).toHaveAttribute('type', 'text');

      await user.click(toggleButton!);
      expect(passwordInput).toHaveAttribute('type', 'password');
    });

    it('should show loading state during form submission', async () => {
      const user = userEvent.setup();
      let resolveLogin: (value: { success: boolean }) => void;
      const loginPromise = new Promise((resolve) => {
        resolveLogin = resolve;
      });
      mockLogin.mockReturnValue(loginPromise);

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      expect(screen.getByText('Processing...')).toBeInTheDocument();
      expect(submitButton).toBeDisabled();

      resolveLogin!({ success: true });
      await waitFor(() => {
        expect(screen.queryByText('Processing...')).not.toBeInTheDocument();
      });
    });
  });

  describe('Login Flow', () => {
    it('should handle successful login', async () => {
      const user = userEvent.setup();
      mockLogin.mockResolvedValue({ success: true });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
        expect(screen.getByText('Login successful! Redirecting...')).toBeInTheDocument();
      });

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/');
      }, { timeout: 2000 });
    });

    it('should handle login failure', async () => {
      const user = userEvent.setup();
      mockLogin.mockResolvedValue({ 
        success: false, 
        error: 'Invalid email or password' 
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'wrongpassword');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
      });
    });

    it('should handle email verification required', async () => {
      const user = userEvent.setup();
      mockLogin.mockResolvedValue({ 
        success: false, 
        requiresVerification: true,
        error: 'Please verify your email address' 
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Verify Email' })).toBeInTheDocument();
        expect(screen.getByLabelText('Verification Code')).toBeInTheDocument();
      });
    });
  });

  describe('Password Reset Flow', () => {
    it('should switch to password reset mode', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const forgotPasswordLink = screen.getByText('Forgot Password?');
      await user.click(forgotPasswordLink);

      expect(screen.getByText('Reset Password')).toBeInTheDocument();
      expect(screen.getByText('Enter your email to receive a reset link')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Send Reset Link' })).toBeInTheDocument();
    });

    it('should handle successful password reset', async () => {
      const user = userEvent.setup();
      mockSendPasswordResetEmail.mockResolvedValue({ success: true });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Switch to reset mode
      const forgotPasswordLink = screen.getByText('Forgot Password?');
      await user.click(forgotPasswordLink);

      const emailInput = screen.getByLabelText('Email Address');
      const submitButton = screen.getByRole('button', { name: 'Send Reset Link' });

      await user.type(emailInput, 'test@example.com');
      await user.click(submitButton);

      await waitFor(() => {
        expect(mockSendPasswordResetEmail).toHaveBeenCalledWith('test@example.com');
        expect(screen.getByText('Password reset email sent! Please check your inbox and follow the instructions.')).toBeInTheDocument();
      });
    });

    it('should handle password reset error', async () => {
      const user = userEvent.setup();
      mockSendPasswordResetEmail.mockResolvedValue({ 
        success: false, 
        error: 'No account found with this email address.' 
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Switch to reset mode
      const forgotPasswordLink = screen.getByText('Forgot Password?');
      await user.click(forgotPasswordLink);

      const emailInput = screen.getByLabelText('Email Address');
      const submitButton = screen.getByRole('button', { name: 'Send Reset Link' });

      await user.type(emailInput, 'nonexistent@example.com');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('No account found with this email address.')).toBeInTheDocument();
      });
    });
  });

  describe('Email Verification Flow', () => {
    it('should handle successful email verification', async () => {
      const user = userEvent.setup();
      mockVerifyEmail.mockResolvedValue({ success: true });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Trigger verification mode by simulating login with verification required
      mockLogin.mockResolvedValue({ 
        success: false, 
        requiresVerification: true,
        error: 'Please verify your email address' 
      });

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Verify Email' })).toBeInTheDocument();
      });

      const verificationInput = screen.getByLabelText('Verification Code');
      const verifyButton = screen.getByRole('button', { name: 'Verify Email' });

      await user.type(verificationInput, '123456');
      await user.click(verifyButton);

      await waitFor(() => {
        expect(mockVerifyEmail).toHaveBeenCalledWith('123456');
        expect(screen.getByText('Email verified successfully! Redirecting...')).toBeInTheDocument();
      });
    });

    it('should handle resend verification email', async () => {
      const user = userEvent.setup();
      mockResendVerificationEmail.mockResolvedValue({ success: true });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Trigger verification mode
      mockLogin.mockResolvedValue({ 
        success: false, 
        requiresVerification: true,
        error: 'Please verify your email address' 
      });

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Verify Email' })).toBeInTheDocument();
      });

      const resendLink = screen.getByText("Didn't receive the code? Resend");
      await user.click(resendLink);

      await waitFor(() => {
        expect(mockResendVerificationEmail).toHaveBeenCalledWith('test@example.com');
        expect(screen.getByText('Verification email sent! Please check your inbox.')).toBeInTheDocument();
      });
    });
  });

  describe('Navigation', () => {
    it('should navigate to signup page', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const signupLink = screen.getByText("Don't have an account? Sign up");
      await user.click(signupLink);

      expect(mockPush).toHaveBeenCalledWith('/signup');
    });

    it('should navigate back to login from other modes', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Switch to reset mode
      const forgotPasswordLink = screen.getByText('Forgot Password?');
      await user.click(forgotPasswordLink);

      expect(screen.getByText('Reset Password')).toBeInTheDocument();

      // Navigate back
      const backButton = screen.getByText('Back to Sign In');
      await user.click(backButton);

      expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    });
  });

  describe('Form Validation', () => {
    it('should require email and password fields', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const submitButton = screen.getByRole('button', { name: 'Sign In' });
      await user.click(submitButton);

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');

      expect(emailInput).toBeRequired();
      expect(passwordInput).toBeRequired();
    });

    it('should validate email format', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      await user.type(emailInput, 'invalid-email');

      expect(emailInput).toHaveAttribute('type', 'email');
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
      expect(screen.getByLabelText('Password')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
    });

    it('should support keyboard navigation', async () => {
      const user = userEvent.setup();
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const googleButton = screen.getByTestId('google-login-btn');
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.tab();
      expect(googleButton).toHaveFocus();

      await user.tab();
      expect(emailInput).toHaveFocus();

      await user.tab();
      expect(passwordInput).toHaveFocus();

      await user.tab();
      // Skip the password visibility toggle button
      await user.tab();
      expect(submitButton).toHaveFocus();
    });
  });

  describe('Error Handling', () => {
    it('should display error messages with proper styling', async () => {
      const user = userEvent.setup();
      mockLogin.mockResolvedValue({ 
        success: false, 
        error: 'Invalid credentials' 
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'wrongpassword');
      await user.click(submitButton);

      await waitFor(() => {
        const errorMessage = screen.getByText('Invalid credentials');
        expect(errorMessage).toBeInTheDocument();
        expect(errorMessage.closest('[role="alert"]')).toHaveClass('bg-red-50', 'border-red-200', 'text-red-700');
      });
    });

    it('should clear error messages on new submission', async () => {
      const user = userEvent.setup();
      mockLogin
        .mockResolvedValueOnce({ success: false, error: 'First error' })
        .mockResolvedValueOnce({ success: false, error: 'Second error' });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'test@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('First error')).toBeInTheDocument();
      });

      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Second error')).toBeInTheDocument();
        expect(screen.queryByText('First error')).not.toBeInTheDocument();
      });
    });
  });
});
