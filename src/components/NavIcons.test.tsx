import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NavIcons from './NavIcons';
import * as WixClientContext from '@/hooks/useWixClientContext';
import * as CookieAuth from '@/hooks/useCookieAuth';

// Mock Next.js router
const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
  usePathname: () => '/',
}));

// Helper to mock useWixClient
function mockUseWixClient(loggedIn: boolean, user = null) {
  jest.spyOn(WixClientContext, 'useWixClient').mockReturnValue({
    wixClient: {},
    isLoggedIn: loggedIn,
    user: user,
    logout: jest.fn(() => Promise.resolve()),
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

describe('NavIcons', () => {
  afterEach(() => {
    jest.resetAllMocks();
  });

  it('shows User icon if not logged in', () => {
    mockUseWixClient(false);
    mockUseCookieAuth(false);
    render(<NavIcons />);
    const userIcon = document.querySelector('.lucide-user');
    expect(userIcon).toBeInTheDocument();
  });

  it('shows UserCircle icon if logged in', () => {
    mockUseWixClient(true);
    mockUseCookieAuth(true);
    render(<NavIcons />);
    const userCircleIcon = document.querySelector('.lucide-circle-user');
    expect(userCircleIcon).toBeInTheDocument();
  });

  it('shows loading spinner when cookie auth is loading', () => {
    mockUseWixClient(false);
    mockUseCookieAuth(false, true);
    render(<NavIcons />);
    const spinner = document.querySelector('.animate-spin');
    expect(spinner).toBeInTheDocument();
  });

  it('redirects to login when profile icon clicked and not logged in', async () => {
    const user = userEvent.setup();
    mockUseWixClient(false);
    mockUseCookieAuth(false);
    render(<NavIcons />);
    
    const profileButton = document.querySelector('.lucide-user')?.closest('button');
    await user.click(profileButton!);
    
    expect(mockPush).toHaveBeenCalledWith('/login');
  });

  it('opens dropdown when profile icon clicked and logged in', async () => {
    const user = userEvent.setup();
    mockUseWixClient(true);
    mockUseCookieAuth(true);
    render(<NavIcons />);
    
    const profileButton = document.querySelector('.lucide-circle-user')?.closest('button');
    await user.click(profileButton!);
    
    // Check if dropdown is visible
    const dropdown = document.querySelector('.absolute.p-4.rounded-xl');
    expect(dropdown).toBeInTheDocument();
  });

  it('dropdown contains Profile and Logout options when logged in', async () => {
    const user = userEvent.setup();
    mockUseWixClient(true);
    mockUseCookieAuth(true);
    render(<NavIcons />);
    
    const profileButton = document.querySelector('.lucide-circle-user')?.closest('button');
    await user.click(profileButton!);
    
    // Check if dropdown contains Profile link
    const profileLink = document.querySelector('a[href="/profile"]');
    expect(profileLink).toBeInTheDocument();
    expect(profileLink).toHaveTextContent('Profile');
    
    // Check if dropdown contains Logout button
    const logoutButton = Array.from(document.querySelectorAll('button')).find(btn => btn.textContent?.includes('Logout'));
    expect(logoutButton).toBeInTheDocument();
    expect(logoutButton).toHaveTextContent('Logout');
  });
});
