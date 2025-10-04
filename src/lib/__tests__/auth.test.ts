/**
 * Comprehensive tests for the authentication system
 */

import { 
  authManager, 
  createWixClient, 
  setAuthCookie, 
  getAuthCookie, 
  removeAuthCookie, 
  processUserData
} from '../auth';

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
      login: jest.fn(),
      register: jest.fn(),
      logout: jest.fn(),
      sendPasswordResetEmail: jest.fn(),
      processVerification: jest.fn(),
      getTokens: jest.fn(),
    },
    members: {
      getMember: jest.fn(),
      getCurrentMember: jest.fn(),
    },
  };
  
  return {
    createClient: jest.fn(() => mockClient),
    OAuthStrategy: jest.fn(),
  };
});

// Mock environment variables
const originalEnv = process.env;
beforeEach(() => {
  process.env = {
    ...originalEnv,
    NEXT_PUBLIC_WIX_CLIENT_ID: 'test-client-id',
  };
});

afterEach(() => {
  process.env = originalEnv;
  jest.clearAllMocks();
});

// Get reference to the mocked client
import { createClient as mockCreateClient } from '@wix/sdk';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const mockWixClient = mockCreateClient({} as any) as any;

describe('Authentication System', () => {
  describe('Cookie Management', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    it('should set auth cookie with correct options', () => {
      const mockToken = { value: 'test-token', expiresAt: Date.now() + 3600000 };
      
      setAuthCookie(mockToken);
      
      expect(require('js-cookie').set).toHaveBeenCalledWith(
        'refreshToken',
        JSON.stringify(mockToken),
        expect.objectContaining({
          expires: 30,
          path: '/',
          secure: false,
          sameSite: 'lax'
        })
      );
    });

    it('should get auth cookie and parse it correctly', () => {
      const mockToken = { value: 'test-token', expiresAt: Date.now() + 3600000 };
      (require('js-cookie').get as jest.Mock).mockReturnValue(JSON.stringify(mockToken));
      
      const result = getAuthCookie();
      
      expect(result).toEqual(mockToken);
    });

    it('should return null for invalid cookie', () => {
      (require('js-cookie').get as jest.Mock).mockReturnValue('invalid-json');
      
      const result = getAuthCookie();
      
      expect(result).toBeNull();
    });

    it('should remove auth cookie', () => {
      removeAuthCookie();
      
      expect(require('js-cookie').remove).toHaveBeenCalledWith('refreshToken', { path: '/' });
    });
  });

  describe('User Data Processing', () => {
    it('should process user data correctly with contact information', () => {
      const mockMemberData = {
        _id: '550e8400-e29b-41d4-a716-446655440000',
        contactId: '550e8400-e29b-41d4-a716-446655440001',
        loginEmail: 'user@example.com',
        contact: {
          firstName: 'John',
          lastName: 'Doe',
          phones: ['+1234567890'],
          emails: ['user@example.com']
        },
        profile: {
          nickname: 'johndoe',
          picture: 'https://example.com/avatar.jpg'
        },
      };

      const result = processUserData(mockMemberData);

      expect(result).toEqual({
        _id: '550e8400-e29b-41d4-a716-446655440000',
        contactId: '550e8400-e29b-41d4-a716-446655440001',
        loginEmail: 'user@example.com',
        email: 'user@example.com',
        firstName: 'John',
        lastName: 'Doe',
        fullName: 'John Doe',
        contact: mockMemberData.contact,
        profile: mockMemberData.profile,
        privacyStatus: undefined,
        status: undefined,
        role: 'member',
        permissions: expect.any(Object),
        memberSince: undefined,
        lastLogin: undefined,
        isVerified: undefined,
        subscriptionTier: 'free',
        customFields: {},
        customerId: undefined,
        totalOrders: 0,
        totalSpent: 0,
        groupIds: [],
        pricingPlanId: undefined,
        preferences: {
          emailNotifications: true,
          smsNotifications: false,
          pushNotifications: true,
          language: 'en',
          timezone: 'UTC'
        }
      });
    });

    it('should process user data with profile information', () => {
      const mockMemberData = {
        _id: '550e8400-e29b-41d4-a716-446655440002',
        loginEmail: 'user@example.com',
        profile: {
          firstName: 'Jane',
          lastName: 'Smith',
          nickname: 'janesmith'
        }
      };

      const result = processUserData(mockMemberData);

      expect(result).toEqual({
        _id: '550e8400-e29b-41d4-a716-446655440002',
        contactId: undefined,
        loginEmail: 'user@example.com',
        email: 'user@example.com',
        firstName: 'Jane',
        lastName: 'Smith',
        fullName: 'Jane Smith',
        contact: undefined,
        profile: mockMemberData.profile,
        privacyStatus: undefined,
        status: undefined,
        role: 'member',
        permissions: expect.any(Object),
        memberSince: undefined,
        lastLogin: undefined,
        isVerified: undefined,
        subscriptionTier: 'free',
        customFields: {},
        customerId: undefined,
        totalOrders: 0,
        totalSpent: 0,
        groupIds: [],
        pricingPlanId: undefined,
        preferences: {
          emailNotifications: true,
          smsNotifications: false,
          pushNotifications: true,
          language: 'en',
          timezone: 'UTC'
        }
      });
    });

    it('should handle owner role correctly', () => {
      const mockMemberData = {
        _id: 'user-123',
        loginEmail: 'owner@example.com',
        isOwner: true
      };

      const result = processUserData(mockMemberData);

      expect(result?.role).toBe('owner');
    });

    it('should handle admin role correctly', () => {
      const mockMemberData = {
        _id: 'user-123',
        loginEmail: 'admin@example.com',
        isAdmin: true
      };

      const result = processUserData(mockMemberData);

      expect(result?.role).toBe('admin');
    });

    it('should return undefined for null input', () => {
      const result = processUserData(null);
      expect(result).toBeUndefined();
    });

    it('should return undefined for undefined input', () => {
      const result = processUserData(undefined);
      expect(result).toBeUndefined();
    });
  });

  describe('AuthManager', () => {
    beforeEach(() => {
      jest.clearAllMocks();
    });

    describe('Initialization', () => {
      it('should initialize with no token', async () => {
        (require('js-cookie').get as jest.Mock).mockReturnValue(null);

        const result = await authManager.initialize();

        expect(result).toEqual({
          isLoggedIn: false,
          user: undefined
        });
      });

      it('should initialize with valid token and user data', async () => {
        const mockToken = { value: 'valid-token' };
        const mockUser = {
          _id: 'user-123',
          loginEmail: 'user@example.com',
          contact: { firstName: 'John', lastName: 'Doe' }
        };

        (require('js-cookie').get as jest.Mock).mockReturnValue(JSON.stringify(mockToken));
        mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

        const result = await authManager.initialize();

        expect(result.isLoggedIn).toBe(true);
        expect(result.user).toBeDefined();
        expect(result.user?.firstName).toBe('John');
        expect(result.user?.lastName).toBe('Doe');
      });

      it('should handle permission denied error gracefully', async () => {
        const mockToken = { value: 'valid-token' };
        (require('js-cookie').get as jest.Mock).mockReturnValue(JSON.stringify(mockToken));
        
        const permissionError = {
          details: {
            applicationError: {
              code: 'PERMISSION_DENIED'
            }
          }
        };
        mockWixClient.members.getCurrentMember.mockRejectedValue(permissionError);

        const result = await authManager.initialize();

        expect(result).toEqual({
          isLoggedIn: true,
          user: undefined
        });
      });
    });

    describe('Login', () => {
      it('should handle successful login', async () => {
        const mockTokens = { refreshToken: { value: 'new-token' } };
        const mockUser = {
          _id: 'user-123',
          loginEmail: 'user@example.com',
          contact: { firstName: 'John', lastName: 'Doe' }
        };

        mockWixClient.auth.login.mockResolvedValue({ loginState: 'SUCCESS' });
        mockWixClient.auth.getTokens.mockResolvedValue(mockTokens);
        mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

        const result = await authManager.login('user@example.com', 'password123');

        expect(result.success).toBe(true);
        expect(result.user).toBeDefined();
        expect(result.user?.firstName).toBe('John');
        expect(require('js-cookie').set).toHaveBeenCalled();
      });

      it('should handle email verification required', async () => {
        mockWixClient.auth.login.mockResolvedValue({ 
          loginState: 'EMAIL_VERIFICATION_REQUIRED' 
        });

        const result = await authManager.login('user@example.com', 'password123');

        expect(result.success).toBe(false);
        expect(result.requiresVerification).toBe(true);
        expect(result.error).toContain('verify your email');
      });

      it('should handle invalid credentials', async () => {
        mockWixClient.auth.login.mockResolvedValue({ 
          loginState: 'FAILURE',
          errorCode: 'invalidEmail'
        });

        const result = await authManager.login('user@example.com', 'wrongpassword');

        expect(result.success).toBe(false);
        expect(result.error).toBe('Invalid email or password');
      });

      it('should handle network errors', async () => {
        mockWixClient.auth.login.mockRejectedValue(new Error('network error'));

        const result = await authManager.login('user@example.com', 'password123');

        expect(result.success).toBe(false);
        expect(result.error).toContain('Network error. Please check your connection and try again.');
      });
    });

    describe('Registration', () => {
      it('should handle successful registration with default options', async () => {
        const mockTokens = { refreshToken: { value: 'new-token' } };
        const mockUser = {
          _id: '550e8400-e29b-41d4-a716-446655440000',
          loginEmail: 'newuser@example.com',
          contact: { firstName: 'Jane', lastName: 'Smith' }
        };

        mockWixClient.auth.register.mockResolvedValue({ loginState: 'SUCCESS' });
        mockWixClient.auth.getTokens.mockResolvedValue(mockTokens);
        mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

        const result = await authManager.register(
          'newuser@example.com', 
          'password123', 
          { firstName: 'Jane', lastName: 'Smith' }
        );

        expect(result.success).toBe(true);
        expect(result.user).toBeDefined();
        expect(result.user?.firstName).toBe('Jane');
        expect(require('js-cookie').set).toHaveBeenCalled();
        expect(mockWixClient.auth.register).toHaveBeenCalledWith(
          expect.objectContaining({
            email: 'newuser@example.com',
            password: 'password123',
            profile: {
              firstName: 'Jane',
              lastName: 'Smith'
            },
            privacyStatus: 'PUBLIC',
            status: 'APPROVED',
            role: 'member',
            subscriptionTier: 'premium',
            customFields: expect.any(Object),
            permissions: expect.any(Object),
            preferences: expect.any(Object)
          })
        );
      });

      it('should handle registration with custom options', async () => {
        const mockTokens = { refreshToken: { value: 'new-token' } };
        const mockUser = {
          _id: '550e8400-e29b-41d4-a716-446655440000',
          loginEmail: 'newuser@example.com',
          contact: { firstName: 'John', lastName: 'Doe' }
        };

        mockWixClient.auth.register.mockResolvedValue({ loginState: 'SUCCESS' });
        mockWixClient.auth.getTokens.mockResolvedValue(mockTokens);
        mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

        const result = await authManager.register(
          'newuser@example.com', 
          'password123', 
          { 
            firstName: 'John', 
            lastName: 'Doe',
            nickname: 'johndoe',
            picture: 'https://example.com/avatar.jpg'
          },
          {
            privacyStatus: 'PRIVATE',
            contactInfo: {
              phones: ['+1234567890']
            }
          }
        );

        expect(result.success).toBe(true);
        expect(mockWixClient.auth.register).toHaveBeenCalledWith(
          expect.objectContaining({
            email: 'newuser@example.com',
            password: 'password123',
            profile: {
              firstName: 'John',
              lastName: 'Doe',
              nickname: 'johndoe',
              picture: 'https://example.com/avatar.jpg'
            },
            privacyStatus: 'PRIVATE',
            status: 'APPROVED',
            contactInfo: {
              phones: ['+1234567890']
            },
            role: 'member',
            subscriptionTier: 'premium',
            customFields: expect.any(Object),
            permissions: expect.any(Object),
            preferences: expect.any(Object)
          })
        );
      });

      it('should validate password length', async () => {
        const result = await authManager.register('test@example.com', '123', {
          firstName: 'John',
          lastName: 'Doe'
        });

        expect(result.success).toBe(false);
        expect(result.error).toBe('Password must be between 4 and 100 characters');
      });

      it('should validate email format', async () => {
        const result = await authManager.register('invalid-email', 'password123', {
          firstName: 'John',
          lastName: 'Doe'
        });

        expect(result.success).toBe(false);
        expect(result.error).toBe('Please enter a valid email address');
      });

      it('should handle existing email error', async () => {
        mockWixClient.auth.register.mockResolvedValue({ 
          loginState: 'FAILURE',
          errorCode: 'emailAlreadyExists'
        });

        const result = await authManager.register(
          'existing@example.com', 
          'password123', 
          { firstName: 'John', lastName: 'Doe' }
        );

        expect(result.success).toBe(false);
        expect(result.error).toBe('An account with this email already exists. Please try logging in instead.');
      });
    });

    describe('Quick Registration', () => {
      it('should handle quick registration with minimal parameters', async () => {
        const mockTokens = { refreshToken: { value: 'new-token' } };
        const mockUser = {
          _id: '550e8400-e29b-41d4-a716-446655440000',
          loginEmail: 'test@example.com',
          contact: { firstName: 'John', lastName: 'Doe' }
        };

        mockWixClient.auth.register.mockResolvedValue({ loginState: 'SUCCESS' });
        mockWixClient.auth.getTokens.mockResolvedValue(mockTokens);
        mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

        const result = await authManager.quickRegister('test@example.com', 'password123', 'John', 'Doe');

        expect(result.success).toBe(true);
        expect(result.user).toBeDefined();
        expect(result.user?.firstName).toBe('John');
        expect(result.user?.lastName).toBe('Doe');
        expect(mockWixClient.auth.register).toHaveBeenCalledWith(
          expect.objectContaining({
            email: 'test@example.com',
            password: 'password123',
            profile: {
              firstName: 'John',
              lastName: 'Doe'
            },
            privacyStatus: 'PUBLIC',
            status: 'APPROVED',
            role: 'member',
            subscriptionTier: 'premium',
            customFields: expect.any(Object),
            permissions: expect.any(Object),
            preferences: expect.any(Object)
          })
        );
      });
    });

    describe('Password Reset', () => {
      it('should handle successful password reset email', async () => {
        mockWixClient.auth.sendPasswordResetEmail.mockResolvedValue({});

        const result = await authManager.sendPasswordResetEmail('user@example.com');

        expect(result.success).toBe(true);
        expect(mockWixClient.auth.sendPasswordResetEmail).toHaveBeenCalledWith(
          'user@example.com',
          expect.any(String)
        );
      });

      it('should handle user not found error', async () => {
        mockWixClient.auth.sendPasswordResetEmail.mockRejectedValue(
          new Error('User not found')
        );

        const result = await authManager.sendPasswordResetEmail('nonexistent@example.com');

        expect(result.success).toBe(false);
        expect(result.error).toBe('No account found with this email address.');
      });
    });

    describe('Email Verification', () => {
      it('should handle successful email verification', async () => {
        const mockTokens = { refreshToken: { value: 'new-token' } };
        const mockUser = {
          _id: 'user-123',
          loginEmail: 'user@example.com',
          contact: { firstName: 'John', lastName: 'Doe' }
        };

        mockWixClient.auth.processVerification.mockResolvedValue({ 
          loginState: 'SUCCESS' 
        });
        mockWixClient.auth.getTokens.mockResolvedValue(mockTokens);
        mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

        const result = await authManager.verifyEmail('123456');

        expect(result.success).toBe(true);
        expect(result.user).toBeDefined();
        expect(require('js-cookie').set).toHaveBeenCalled();
      });

      it('should handle invalid verification code', async () => {
        mockWixClient.auth.processVerification.mockResolvedValue({ 
          loginState: 'FAILURE' 
        });

        const result = await authManager.verifyEmail('invalid-code');

        expect(result.success).toBe(false);
        expect(result.error).toBe('Invalid verification code. Please try again.');
      });
    });

    describe('Logout', () => {
      it('should handle successful logout', async () => {
        mockWixClient.auth.logout.mockResolvedValue({});

        await authManager.logout();

        expect(mockWixClient.auth.logout).toHaveBeenCalledWith(expect.any(String));
        expect(require('js-cookie').remove).toHaveBeenCalled();
      });

      it('should handle logout error gracefully', async () => {
        mockWixClient.auth.logout.mockRejectedValue(new Error('Logout failed'));

        await authManager.logout();

        expect(require('js-cookie').remove).toHaveBeenCalled();
      });
    });

    describe('User Data Fetching', () => {
      it('should fetch current user data successfully', async () => {
        const mockUser = {
          _id: 'user-123',
          loginEmail: 'user@example.com',
          contact: { firstName: 'John', lastName: 'Doe' }
        };

        mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

        const result = await authManager.getCurrentUser();

        expect(result).toBeDefined();
        expect(result?.firstName).toBe('John');
        expect(result?.lastName).toBe('Doe');
      });

      it('should handle permission denied when fetching user data', async () => {
        const permissionError = {
          details: {
            applicationError: {
              code: 'PERMISSION_DENIED'
            }
          }
        };
        mockWixClient.members.getCurrentMember.mockRejectedValue(permissionError);
        (require('js-cookie').get as jest.Mock).mockReturnValue(JSON.stringify({ value: 'valid-token' }));

        const result = await authManager.getCurrentUser();

        expect(result).toBeDefined();
        expect(result?.role).toBe('authenticated');
        expect(result?._id).toBeUndefined();
      });
    });


    describe('Client Management', () => {
      it('should check if user is logged in', () => {
        (require('js-cookie').get as jest.Mock).mockReturnValue(JSON.stringify({ value: 'token' }));
        
        const result = authManager.isLoggedIn();
        
        expect(result).toBe(true);
      });

      it('should return false when not logged in', () => {
        (require('js-cookie').get as jest.Mock).mockReturnValue(null);
        
        const result = authManager.isLoggedIn();
        
        expect(result).toBe(false);
      });

      it('should refresh client', () => {
        const client = authManager.refreshClient();
        
        expect(client).toBeDefined();
        expect(mockCreateClient).toHaveBeenCalled();
      });
    });
  });

  describe('Error Handling', () => {
    it('should handle missing environment variables', () => {
      process.env.NEXT_PUBLIC_WIX_CLIENT_ID = '';
      
      expect(() => createWixClient()).toThrow('NEXT_PUBLIC_WIX_CLIENT_ID is not defined');
    });

    it('should handle malformed cookie data', () => {
      (require('js-cookie').get as jest.Mock).mockReturnValue('invalid-json');
      
      const result = getAuthCookie();
      
      expect(result).toBeNull();
    });

    it('should handle token persistence errors gracefully', async () => {
      mockWixClient.auth.login.mockResolvedValue({ loginState: 'SUCCESS' });
      mockWixClient.auth.getTokens.mockRejectedValue(new Error('Token error'));

      const result = await authManager.login('user@example.com', 'password123');

      expect(result.success).toBe(true);
      expect(require('js-cookie').set).not.toHaveBeenCalled();
    });
  });

  describe('Integration Scenarios', () => {
    it('should handle complete login flow', async () => {
      const mockTokens = { refreshToken: { value: 'new-token' } };
      const mockUser = {
        _id: 'user-123',
        loginEmail: 'user@example.com',
        contact: { firstName: 'John', lastName: 'Doe' }
      };

      // Login
      mockWixClient.auth.login.mockResolvedValue({ loginState: 'SUCCESS' });
      mockWixClient.auth.getTokens.mockResolvedValue(mockTokens);
      mockWixClient.members.getCurrentMember.mockResolvedValue(mockUser);

      const loginResult = await authManager.login('user@example.com', 'password123');
      expect(loginResult.success).toBe(true);

      // Initialize (simulate page refresh) - need to set cookie first
      (require('js-cookie').get as jest.Mock).mockReturnValue(JSON.stringify({ value: 'new-token' }));
      const initResult = await authManager.initialize();
      expect(initResult.isLoggedIn).toBe(true);
      expect(initResult.user?.firstName).toBe('John');

      // Get current user
      const userResult = await authManager.getCurrentUser();
      expect(userResult?.firstName).toBe('John');

      // Logout
      mockWixClient.auth.logout.mockResolvedValue({});
      await authManager.logout();
      expect(require('js-cookie').remove).toHaveBeenCalled();
    });

    it('should handle cross-tab authentication sync', async () => {
      // Simulate login in one tab
      const mockTokens = { refreshToken: { value: 'new-token' } };
      (require('js-cookie').get as jest.Mock).mockReturnValue(JSON.stringify(mockTokens));
      
      const initResult = await authManager.initialize();
      expect(initResult.isLoggedIn).toBe(true);

      // Simulate logout in another tab (cookie removed)
        (require('js-cookie').get as jest.Mock).mockReturnValue(null);
      
      const newInitResult = await authManager.initialize();
      expect(newInitResult.isLoggedIn).toBe(false);
    });
  });
});
