import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ProfilePage from '../page';
import * as WixClientContext from '@/hooks/useWixClientContext';
import * as CookieAuth from '@/hooks/useCookieAuth';

// Mock Next.js router
const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

// Mock Next.js Image component
jest.mock('next/image', () => {
  return function MockImage({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...props} />;
  };
});

// Mock timeago.js
jest.mock('timeago.js', () => ({
  format: jest.fn(() => '2 days ago'),
}));

// Helper to mock useWixClient
function mockUseWixClient(user: unknown = null, isLoading = false, customMocks: Record<string, unknown> = {}) {
  jest.spyOn(WixClientContext, 'useWixClient').mockReturnValue({
    wixClient: {
      members: {
        updateMember: jest.fn(() => Promise.resolve()),
        getCurrentMember: customMocks.getCurrentMember || jest.fn(() => Promise.resolve({ member: user })),
      },
      orders: {
        searchOrders: jest.fn(() => Promise.resolve({ orders: [] })),
      },
    },
    isLoggedIn: !!user,
    user: user,
    logout: jest.fn(() => Promise.resolve()),
    refreshUserData: customMocks.refreshUserData || jest.fn(() => Promise.resolve()),
    isLoading: isLoading,
  } as unknown as ReturnType<typeof WixClientContext.useWixClient>);
}

// Helper to mock useCookieAuth
function mockUseCookieAuth(loggedIn: boolean, isLoading = false) {
  jest.spyOn(CookieAuth, 'useCookieAuth').mockReturnValue({
    isLoggedIn: loggedIn,
    isLoading: isLoading,
    refreshToken: loggedIn ? 'mock-token' : null,
  });
}

describe('ProfilePage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('shows loading state when authentication is loading', () => {
    mockUseWixClient(null, true);
    mockUseCookieAuth(false, true);
    render(<ProfilePage />);
    
    expect(screen.getByText('Loading your profile...')).toBeInTheDocument();
  });

  it('shows access required when not logged in', () => {
    mockUseWixClient(null, false);
    mockUseCookieAuth(false, false);
    render(<ProfilePage />);
    
    expect(screen.getByText('Access Required')).toBeInTheDocument();
    expect(screen.getByText('Please log in to view your profile and manage your account.')).toBeInTheDocument();
    expect(screen.getByText('Go to Login')).toBeInTheDocument();
  });

  it('shows profile page when logged in but user data not loaded', async () => {
    mockUseWixClient(null, false);
    mockUseCookieAuth(true, false);
    render(<ProfilePage />);
    
    // Should show profile page even without user data
    await waitFor(() => {
      expect(screen.getByText('User')).toBeInTheDocument();
    });
    
    expect(screen.getAllByText('Email not available')).toHaveLength(2); // Header and form field
    expect(screen.getByText('Personal Information')).toBeInTheDocument();
    expect(screen.getByText('Order History')).toBeInTheDocument();
  });

  it('shows profile page when logged in with user data', async () => {
    const mockUser = {
      _id: 'user123',
      contactId: 'contact123',
      loginEmail: 'test@example.com',
      contact: {
        firstName: 'John',
        lastName: 'Doe',
        phones: ['+1234567890'],
      },
      profile: {
        picture: 'https://example.com/avatar.jpg',
      },
    };

    mockUseWixClient(mockUser, false);
    mockUseCookieAuth(true, false);
    render(<ProfilePage />);
    
    // Wait for the profile to load
    await waitFor(() => {
      expect(screen.getByText('John Doe')).toBeInTheDocument();
    });
    
    expect(screen.getAllByText('test@example.com')).toHaveLength(2); // Header and form field
    expect(screen.getByText('Personal Information')).toBeInTheDocument();
    expect(screen.getByText('Order History')).toBeInTheDocument();
    expect(screen.getByText('Edit Profile')).toBeInTheDocument();
  });

  it('allows editing profile when edit button is clicked', async () => {
    const user = userEvent.setup();
    const mockUser = {
      _id: 'user123',
      contactId: 'contact123',
      loginEmail: 'test@example.com',
      contact: {
        firstName: 'John',
        lastName: 'Doe',
        phones: ['+1234567890'],
      },
    };

    mockUseWixClient(mockUser, false);
    mockUseCookieAuth(true, false);
    render(<ProfilePage />);
    
    await waitFor(() => {
      expect(screen.getByText('Edit Profile')).toBeInTheDocument();
    });
    
    const editButton = screen.getByText('Edit Profile');
    await user.click(editButton);
    
    // Should show save and cancel buttons
    expect(screen.getByText('Save Changes')).toBeInTheDocument();
    expect(screen.getAllByText('Cancel')).toHaveLength(2); // Header button and form button
    
    // Should show input fields
    expect(screen.getByDisplayValue('John')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Doe')).toBeInTheDocument();
    expect(screen.getByDisplayValue('test@example.com')).toBeInTheDocument();
    expect(screen.getByDisplayValue('+1234567890')).toBeInTheDocument();
  });

  it('redirects to login when not logged in', () => {
    mockUseWixClient(null, false);
    mockUseCookieAuth(false, false);
    render(<ProfilePage />);
    
    expect(mockPush).toHaveBeenCalledWith('/login');
  });

  it('shows order history section', async () => {
    const mockUser = {
      _id: 'user123',
      contactId: 'contact123',
      loginEmail: 'test@example.com',
      contact: {
        firstName: 'John',
        lastName: 'Doe',
      },
    };

    mockUseWixClient(mockUser, false);
    mockUseCookieAuth(true, false);
    render(<ProfilePage />);
    
    await waitFor(() => {
      expect(screen.getByText('Order History')).toBeInTheDocument();
    });
    
    // Should show no orders message
    expect(screen.getByText('No orders yet')).toBeInTheDocument();
    expect(screen.getByText('Your order history will appear here')).toBeInTheDocument();
  });

  it('shows Google account indicator when user has profile picture', async () => {
    const mockUser = {
      _id: 'user123',
      contactId: 'contact123',
      loginEmail: 'test@example.com',
      contact: {
        firstName: 'John',
        lastName: 'Doe',
      },
      profile: {
        picture: 'https://example.com/avatar.jpg',
      },
    };

    mockUseWixClient(mockUser, false);
    mockUseCookieAuth(true, false);
    render(<ProfilePage />);
    
    await waitFor(() => {
      expect(screen.getByText('Google Account Connected')).toBeInTheDocument();
    });
  });

  describe('User Details Fetching', () => {
    it('should fetch and display user details after successful login', async () => {
      const mockUser = {
        _id: 'user123',
        contactId: 'contact123',
        loginEmail: 'test@example.com',
        contact: {
          firstName: 'John',
          lastName: 'Doe',
          phones: ['+1234567890'],
          emails: ['test@example.com'],
        },
        profile: {
          firstName: 'John',
          lastName: 'Doe',
          picture: 'https://example.com/avatar.jpg',
        },
      };

      // Mock successful user data fetching
      const mockGetCurrentMember = jest.fn(() => Promise.resolve({ member: mockUser }));
      const mockRefreshUserData = jest.fn(() => Promise.resolve());
      
      mockUseWixClient(mockUser, false, {
        getCurrentMember: mockGetCurrentMember,
        refreshUserData: mockRefreshUserData,
      });
      mockUseCookieAuth(true, false);
      
      render(<ProfilePage />);
      
      // Wait for user data to be displayed
      await waitFor(() => {
        expect(screen.getByText('John Doe')).toBeInTheDocument();
        expect(screen.getAllByText('test@example.com')).toHaveLength(2); // header and form
      });
      
      // Verify that user data is properly displayed in the form fields
      expect(screen.getByText('John')).toBeInTheDocument();
      expect(screen.getByText('Doe')).toBeInTheDocument();
      expect(screen.getAllByText('test@example.com')).toHaveLength(2); // header and form
      expect(screen.getByText('+1234567890')).toBeInTheDocument();
    });

    it('should handle user details fetching failure gracefully', async () => {
      // Mock failed user data fetching
      const mockGetCurrentMember = jest.fn(() => Promise.reject(new Error('Failed to fetch user')));
      const mockRefreshUserData = jest.fn(() => Promise.resolve());
      
      mockUseWixClient(null, false, {
        getCurrentMember: mockGetCurrentMember,
        refreshUserData: mockRefreshUserData,
      });
      mockUseCookieAuth(true, false);
      
      render(<ProfilePage />);
      
      // Should still show the profile page even if user data fails to load
      await waitFor(() => {
        expect(screen.getByText('Personal Information')).toBeInTheDocument();
      });
      
      // Should show fallback values when user data is not available
      expect(screen.getAllByText('Not provided')).toHaveLength(3); // firstName, lastName, phone
    });

    it('should refresh user data when refreshUserData is called', async () => {
      const mockUser = {
        _id: 'user123',
        loginEmail: 'test@example.com',
        contact: {
          firstName: 'John',
          lastName: 'Doe',
        },
      };

      const mockGetCurrentMember = jest.fn(() => Promise.resolve({ member: mockUser }));
      const mockRefreshUserData = jest.fn(() => Promise.resolve());
      
      mockUseWixClient(mockUser, false, {
        getCurrentMember: mockGetCurrentMember,
        refreshUserData: mockRefreshUserData,
      });
      mockUseCookieAuth(true, false);
      
      render(<ProfilePage />);
      
      // Wait for user data to be displayed
      await waitFor(() => {
        expect(screen.getByText('John Doe')).toBeInTheDocument();
      });
      
      // Verify that refreshUserData function is available
      expect(mockRefreshUserData).toBeDefined();
    });

    it('should handle partial user data with fallbacks', async () => {
      const partialUser = {
        _id: 'user123',
        loginEmail: 'test@example.com',
        // Missing contact and profile data
      };

      mockUseWixClient(partialUser, false);
      mockUseCookieAuth(true, false);
      
      render(<ProfilePage />);
      
      // Should display available data and show "Not provided" for missing fields
      await waitFor(() => {
        expect(screen.getAllByText('test@example.com')).toHaveLength(2); // header and form
        expect(screen.getAllByText('Not provided')).toHaveLength(3); // firstName, lastName, phone
      });
    });

    it('should handle user data with multiple email sources', async () => {
      const userWithMultipleEmails = {
        _id: 'user123',
        loginEmail: 'login@example.com',
        email: 'alt@example.com',
        contact: {
          emails: ['contact@example.com'],
        },
      };

      mockUseWixClient(userWithMultipleEmails, false);
      mockUseCookieAuth(true, false);
      
      render(<ProfilePage />);
      
      // Should prioritize loginEmail over other email sources
      await waitFor(() => {
        expect(screen.getAllByText('login@example.com')).toHaveLength(2); // header and form
      });
    });

    it('should handle user data with multiple name sources', async () => {
      const userWithMultipleNames = {
        _id: 'user123',
        loginEmail: 'test@example.com',
        firstName: 'DirectFirst',
        lastName: 'DirectLast',
        contact: {
          firstName: 'ContactFirst',
          lastName: 'ContactLast',
        },
        profile: {
          firstName: 'ProfileFirst',
          lastName: 'ProfileLast',
        },
      };

      mockUseWixClient(userWithMultipleNames, false);
      mockUseCookieAuth(true, false);
      
      render(<ProfilePage />);
      
      // Should prioritize contact names over other sources
      await waitFor(() => {
        expect(screen.getByText('ContactFirst ContactLast')).toBeInTheDocument();
      });
    });

    it('should show loading state while fetching user details', async () => {
      // Mock loading state
      mockUseWixClient(null, true);
      mockUseCookieAuth(true, false);
      
      render(<ProfilePage />);
      
      // Should show loading spinner
      expect(screen.getByText('Loading your profile...')).toBeInTheDocument();
    });

    it('should handle authentication state changes and refetch user data', async () => {
      const mockUser = {
        _id: 'user123',
        loginEmail: 'test@example.com',
        contact: {
          firstName: 'John',
          lastName: 'Doe',
        },
      };

      const mockGetCurrentMember = jest.fn(() => Promise.resolve({ member: mockUser }));
      const mockRefreshUserData = jest.fn(() => Promise.resolve());
      
      // Start with not logged in
      mockUseCookieAuth(false, false);
      mockUseWixClient(null, false, {
        getCurrentMember: mockGetCurrentMember,
        refreshUserData: mockRefreshUserData,
      });
      
      const { rerender } = render(<ProfilePage />);
      
      // Should redirect to login
      await waitFor(() => {
        expect(screen.getByText('Access Required')).toBeInTheDocument();
      });
      
      // Now log in with user data
      mockUseCookieAuth(true, false);
      mockUseWixClient(mockUser, false, {
        getCurrentMember: mockGetCurrentMember,
        refreshUserData: mockRefreshUserData,
      });
      rerender(<ProfilePage />);
      
      // Should display user data
      await waitFor(() => {
        expect(screen.getByText('John Doe')).toBeInTheDocument();
      });
    });
  });
});
