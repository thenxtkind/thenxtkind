/**
 * Complete authentication flow integration tests with actual pages
 */

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRouter } from 'next/navigation';
import LoginPage from '@/app/login/page';
import SignupPage from '@/app/signup/page';
import { WixClientContextProvider } from '@/context/WixContext';
import { authManager } from '@/lib/auth';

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

describe('Complete Authentication Flow Integration Tests', () => {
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

  describe('Complete Login Flow', () => {
    it('should handle successful login from start to finish', async () => {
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
          <LoginPage />
        </WixClientContextProvider>
      );

      // Fill in login form
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'user@example.com');
      await user.type(passwordInput, 'securepassword123');
      await user.click(submitButton);

      // Verify API call
      await waitFor(() => {
        expect(authManager.login).toHaveBeenCalledWith('user@example.com', 'securepassword123');
      });

      // Verify success message
      await waitFor(() => {
        expect(screen.getByText('Login successful! Redirecting...')).toBeInTheDocument();
      });

      // Verify navigation
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/');
      }, { timeout: 2000 });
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
      (authManager.verifyEmail as jest.Mock).mockResolvedValue({ 
        success: true,
        user: {
          _id: 'user-123',
          loginEmail: 'user@example.com',
          firstName: 'John',
          lastName: 'Doe'
        }
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Attempt login
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'unverified@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      // Should switch to verification mode
      await waitFor(() => {
        expect(screen.getByRole('heading', { name: 'Verify Email' })).toBeInTheDocument();
        expect(screen.getByLabelText('Verification Code')).toBeInTheDocument();
      });

      // Enter verification code
      const verificationInput = screen.getByLabelText('Verification Code');
      const verifyButton = screen.getByRole('button', { name: 'Verify Email' });

      await user.type(verificationInput, '123456');
      await user.click(verifyButton);

      // Verify email verification API call
      await waitFor(() => {
        expect(authManager.verifyEmail).toHaveBeenCalledWith('123456');
      });

      // Should show success and redirect
      await waitFor(() => {
        expect(screen.getByText('Email verified successfully! Redirecting...')).toBeInTheDocument();
      });
    });

    it('should handle login failure with error message', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock).mockResolvedValue({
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

      await user.type(emailInput, 'user@example.com');
      await user.type(passwordInput, 'wrongpassword');
      await user.click(submitButton);

      // Verify error message
      await waitFor(() => {
        expect(screen.getByText('Invalid email or password')).toBeInTheDocument();
      });

      // Should not navigate
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  describe('Complete Registration Flow', () => {
    it('should handle successful registration from start to finish', async () => {
      const user = userEvent.setup();
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'john.doe@example.com',
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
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
          <SignupPage />
        </WixClientContextProvider>
      );

      // Fill in registration form
      const firstNameInput = screen.getByLabelText('First Name');
      const lastNameInput = screen.getByLabelText('Last Name');
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const confirmPasswordInput = screen.getByLabelText('Confirm Password');
      const submitButton = screen.getByRole('button', { name: 'Create Account' });

      await user.type(firstNameInput, 'John');
      await user.type(lastNameInput, 'Doe');
      await user.type(emailInput, 'john.doe@example.com');
      await user.type(passwordInput, 'securepassword123');
      await user.type(confirmPasswordInput, 'securepassword123');
      await user.click(submitButton);

      // Verify API call
      await waitFor(() => {
        expect(authManager.register).toHaveBeenCalledWith(
          'john.doe@example.com',
          'securepassword123',
          { firstName: 'John', lastName: 'Doe' }
        );
      });

      // Verify success message
      await waitFor(() => {
        expect(screen.getByText('Registration successful! Redirecting...')).toBeInTheDocument();
      });

      // Verify navigation
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/');
      }, { timeout: 2000 });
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
          <SignupPage />
        </WixClientContextProvider>
      );

      // Fill in registration form with existing email
      const firstNameInput = screen.getByLabelText('First Name');
      const lastNameInput = screen.getByLabelText('Last Name');
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const confirmPasswordInput = screen.getByLabelText('Confirm Password');
      const submitButton = screen.getByRole('button', { name: 'Create Account' });

      await user.type(firstNameInput, 'Jane');
      await user.type(lastNameInput, 'Smith');
      await user.type(emailInput, 'existing@example.com');
      await user.type(passwordInput, 'password123');
      await user.type(confirmPasswordInput, 'password123');
      await user.click(submitButton);

      // Verify error message
      await waitFor(() => {
        expect(screen.getByText('Email already exists')).toBeInTheDocument();
      });

      // Should not navigate
      expect(mockPush).not.toHaveBeenCalled();
    });
  });

  describe('Password Reset Flow', () => {
    it('should handle complete password reset flow', async () => {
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
          <LoginPage />
        </WixClientContextProvider>
      );

      // Navigate to password reset
      const forgotPasswordLink = screen.getByText('Forgot Password?');
      await user.click(forgotPasswordLink);

      // Verify mode change
      expect(screen.getByText('Reset Password')).toBeInTheDocument();

      // Fill in email
      const emailInput = screen.getByLabelText('Email Address');
      const submitButton = screen.getByRole('button', { name: 'Send Reset Link' });

      await user.type(emailInput, 'user@example.com');
      await user.click(submitButton);

      // Verify API call
      await waitFor(() => {
        expect(authManager.sendPasswordResetEmail).toHaveBeenCalledWith('user@example.com');
      });

      // Verify success message
      await waitFor(() => {
        expect(screen.getByText('Password reset email sent! Please check your inbox and follow the instructions.')).toBeInTheDocument();
      });

      // Should return to login mode
      await waitFor(() => {
        expect(screen.getByText('Welcome Back')).toBeInTheDocument();
      });
    });

    it('should handle password reset with non-existent email', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.sendPasswordResetEmail as jest.Mock).mockResolvedValue({ 
        success: false, 
        error: 'No account found with this email address.' 
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Navigate to password reset
      const forgotPasswordLink = screen.getByText('Forgot Password?');
      await user.click(forgotPasswordLink);

      // Fill in non-existent email
      const emailInput = screen.getByLabelText('Email Address');
      const submitButton = screen.getByRole('button', { name: 'Send Reset Link' });

      await user.type(emailInput, 'nonexistent@example.com');
      await user.click(submitButton);

      // Verify error message
      await waitFor(() => {
        expect(screen.getByText('No account found with this email address.')).toBeInTheDocument();
      });
    });
  });

  describe('Cross-Page Navigation', () => {
    it('should navigate between login and signup pages', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });

      // Start on login page
      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Navigate to signup
      const signupLink = screen.getByText("Don't have an account? Sign up");
      await user.click(signupLink);

      expect(mockPush).toHaveBeenCalledWith('/signup');

      // Now render signup page
      render(
        <WixClientContextProvider>
          <SignupPage />
        </WixClientContextProvider>
      );

      // Navigate back to login
      const loginLink = screen.getByText('Already have an account? Sign in');
      await user.click(loginLink);

      expect(mockPush).toHaveBeenCalledWith('/login');
    });
  });

  describe('Google OAuth Integration', () => {
    it('should handle Google OAuth login', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.loginWithGoogle as jest.Mock).mockResolvedValue(undefined);

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Click Google login button
      const googleButton = screen.getByTestId('google-login-btn');
      await user.click(googleButton);

      // Verify Google OAuth was called
      await waitFor(() => {
        expect(authManager.loginWithGoogle).toHaveBeenCalled();
      });
    });
  });

  describe('Form Validation Integration', () => {
    it('should prevent submission with invalid email format', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'invalid-email');
      await user.type(passwordInput, 'password123');

      // Try to submit
      await user.click(submitButton);

      // Should not call API with invalid email
      expect(authManager.login).not.toHaveBeenCalled();
    });

    it('should prevent registration with mismatched passwords', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });

      render(
        <WixClientContextProvider>
          <SignupPage />
        </WixClientContextProvider>
      );

      const firstNameInput = screen.getByLabelText('First Name');
      const lastNameInput = screen.getByLabelText('Last Name');
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const confirmPasswordInput = screen.getByLabelText('Confirm Password');
      const submitButton = screen.getByRole('button', { name: 'Create Account' });

      await user.type(firstNameInput, 'John');
      await user.type(lastNameInput, 'Doe');
      await user.type(emailInput, 'john@example.com');
      await user.type(passwordInput, 'password123');
      await user.type(confirmPasswordInput, 'differentpassword');

      // Try to submit
      await user.click(submitButton);

      // Should show error and not call API
      await waitFor(() => {
        expect(screen.getByText('Passwords do not match')).toBeInTheDocument();
      });

      expect(authManager.register).not.toHaveBeenCalled();
    });
  });

  describe('Loading States Integration', () => {
    it('should show loading state during authentication', async () => {
      const user = userEvent.setup();
      let resolveLogin: (value: any) => void;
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
          <LoginPage />
        </WixClientContextProvider>
      );

      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'user@example.com');
      await user.type(passwordInput, 'password123');
      await user.click(submitButton);

      // Should show loading state
      expect(screen.getByText('Processing...')).toBeInTheDocument();
      expect(submitButton).toBeDisabled();

      // Resolve the promise
      resolveLogin!({ success: true, user: null });

      await waitFor(() => {
        expect(screen.queryByText('Processing...')).not.toBeInTheDocument();
        expect(submitButton).not.toBeDisabled();
      });
    });
  });

  describe('Error Recovery', () => {
    it('should allow retry after failed login', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock)
        .mockResolvedValueOnce({ success: false, error: 'Invalid credentials' })
        .mockResolvedValueOnce({ 
          success: true, 
          user: { _id: 'user-123', loginEmail: 'user@example.com' } 
        });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // First attempt - should fail
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'user@example.com');
      await user.type(passwordInput, 'wrongpassword');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Invalid credentials')).toBeInTheDocument();
      });

      // Correct password and retry
      await user.clear(passwordInput);
      await user.type(passwordInput, 'correctpassword');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Login successful! Redirecting...')).toBeInTheDocument();
      });
    });

    it('should clear errors when switching between modes', async () => {
      const user = userEvent.setup();

      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: false,
        user: null
      });
      (authManager.login as jest.Mock).mockResolvedValue({ 
        success: false, 
        error: 'Login failed' 
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Trigger error
      const emailInput = screen.getByLabelText('Email Address');
      const passwordInput = screen.getByLabelText('Password');
      const submitButton = screen.getByRole('button', { name: 'Sign In' });

      await user.type(emailInput, 'user@example.com');
      await user.type(passwordInput, 'password');
      await user.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Login failed')).toBeInTheDocument();
      });

      // Switch to password reset mode
      const forgotPasswordLink = screen.getByText('Forgot Password?');
      await user.click(forgotPasswordLink);

      // Error should be cleared
      expect(screen.queryByText('Login failed')).not.toBeInTheDocument();

      // Switch back to login
      const backButton = screen.getByText('Back to Sign In');
      await user.click(backButton);

      // Error should still be cleared
      expect(screen.queryByText('Login failed')).not.toBeInTheDocument();
    });
  });

  describe('User Data Persistence', () => {
    it('should maintain user data across page refreshes', async () => {
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
        role: 'member'
      };

      // Simulate page refresh with existing user
      (authManager.initialize as jest.Mock).mockResolvedValue({
        isLoggedIn: true,
        user: mockUser
      });

      render(
        <WixClientContextProvider>
          <LoginPage />
        </WixClientContextProvider>
      );

      // Should show user is already logged in
      await waitFor(() => {
        expect(screen.getByText('You are already logged in')).toBeInTheDocument();
      });

      // Should redirect to home
      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/');
      });
    });
  });
});
