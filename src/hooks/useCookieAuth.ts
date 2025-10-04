"use client";

import { useState, useEffect } from 'react';
import { getAuthCookie, triggerCookieChange } from '@/lib/auth';

interface CookieAuthState {
  isLoggedIn: boolean;
  isLoading: boolean;
  refreshToken: unknown;
}

export const useCookieAuth = (): CookieAuthState => {
  const [authState, setAuthState] = useState<CookieAuthState>({
    isLoggedIn: false,
    isLoading: true,
    refreshToken: null,
  });

  const checkAuthFromCookie = () => {
    try {
      const refreshToken = getAuthCookie();
      
      if (refreshToken && typeof refreshToken === 'object' && Object.keys(refreshToken).length > 0) {
        setAuthState({
          isLoggedIn: true,
          isLoading: false,
          refreshToken,
        });
        return;
      }
      
      // No valid token found
      setAuthState({
        isLoggedIn: false,
        isLoading: false,
        refreshToken: null,
      });
    } catch (error) {
      // Invalid token format or parsing error
      console.warn('Invalid refresh token format:', error);
      setAuthState({
        isLoggedIn: false,
        isLoading: false,
        refreshToken: null,
      });
    }
  };

  useEffect(() => {
    // Initial check
    checkAuthFromCookie();

    // Listen for cookie changes (for cross-tab sync)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'refreshToken' || e.key === null) {
        checkAuthFromCookie();
      }
    };

    // Listen for custom cookie change events
    const handleCookieChange = () => {
      checkAuthFromCookie();
    };

    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('cookieChange', handleCookieChange);

    // Poll for cookie changes (fallback for browsers that don't support storage events)
    const pollInterval = setInterval(checkAuthFromCookie, 1000);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('cookieChange', handleCookieChange);
      clearInterval(pollInterval);
    };
  }, []);

  return authState;
};

// Re-export triggerCookieChange for backward compatibility
export { triggerCookieChange };
