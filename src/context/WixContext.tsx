"use client";

import { createContext, ReactNode, useEffect, useState, useCallback } from "react";
import { authManager, User, AuthResponse, createWixClient } from "@/lib/auth";

export type WixClient = ReturnType<typeof createWixClient>;

// User interface is now imported from auth.ts

interface AuthContextType {
  wixClient: WixClient;
  isLoggedIn: boolean;
  isLoading: boolean;
  user: User | null;
  login: (email: string, password: string) => Promise<AuthResponse>;
  register: (email: string, password: string, profile: { firstName: string; lastName: string }) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  refreshAuthState: () => Promise<void>;
  refreshUserData: () => Promise<void>;
  sendPasswordResetEmail: (email: string) => Promise<AuthResponse>;
  verifyEmail: (verificationCode: string) => Promise<AuthResponse>;
  resendVerificationEmail: (email: string) => Promise<AuthResponse>;
}

export const WixClientContext = createContext<AuthContextType | null>(null);

export const WixClientContextProvider = ({
    children,
}: {
    children: ReactNode;
}) => {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [user, setUser] = useState<User | null>(null);
    const [currentClient, setCurrentClient] = useState<WixClient>(createWixClient());

    // Initialize authentication state
    const initializeAuth = useCallback(async () => {
        try {
            setIsLoading(true);
            const { isLoggedIn: loggedIn, user: userData } = await authManager.initialize();
            setIsLoggedIn(loggedIn);
            setUser(userData || null);
        } catch (error) {
            console.error("Auth initialization error:", error);
            setIsLoggedIn(false);
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Refresh Wix client with current tokens
    const refreshWixClient = useCallback(() => {
        const newClient = authManager.refreshClient();
        setCurrentClient(newClient);
        return newClient;
    }, []);

    // Refresh auth state
    const refreshAuthState = useCallback(async () => {
        await initializeAuth();
    }, [initializeAuth]);

    // Refresh user data specifically
    const refreshUserData = useCallback(async () => {
        if (isLoggedIn) {
            try {
                const userData = await authManager.getCurrentUser();
                setUser(userData || null);
            } catch (error) {
                console.error("Could not refresh user data:", error);
                setUser(null);
            }
        }
    }, [isLoggedIn]);

    // Login function
    const login = useCallback(async (email: string, password: string) => {
        try {
            setIsLoading(true);
            const response = await authManager.login(email, password);
            
            if (response.success) {
                setIsLoggedIn(true);
                setUser(response.user || null);
                refreshWixClient();
            }
            
            return response;
        } catch (error) {
            console.error("Login error:", error);
            return { success: false, error: 'Login failed. Please try again.' };
        } finally {
            setIsLoading(false);
        }
    }, [refreshWixClient]);

    // Register function
    const register = useCallback(async (email: string, password: string, profile: { firstName: string; lastName: string }) => {
        try {
            setIsLoading(true);
            const response = await authManager.register(email, password, profile);
            
            if (response.success) {
                setIsLoggedIn(true);
                setUser(response.user || null);
                refreshWixClient();
            }
            
            return response;
        } catch (error) {
            console.error("Registration error:", error);
            return { success: false, error: 'Registration failed' };
        } finally {
            setIsLoading(false);
        }
    }, [refreshWixClient]);


    // Send password reset email
    const sendPasswordResetEmail = useCallback(async (email: string) => {
        try {
            setIsLoading(true);
            return await authManager.sendPasswordResetEmail(email);
        } catch (error) {
            console.error("Password reset error:", error);
            return { success: false, error: 'Failed to send password reset email. Please try again.' };
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Verify email with code
    const verifyEmail = useCallback(async (verificationCode: string) => {
        try {
            setIsLoading(true);
            const response = await authManager.verifyEmail(verificationCode);
            
            if (response.success) {
                setIsLoggedIn(true);
                setUser(response.user || null);
                refreshWixClient();
            }
            
            return response;
        } catch (error) {
            console.error("Email verification error:", error);
            return { success: false, error: 'Email verification failed. Please try again.' };
        } finally {
            setIsLoading(false);
        }
    }, [refreshWixClient]);

    // Resend verification email
    const resendVerificationEmail = useCallback(async (email: string) => {
        try {
            setIsLoading(true);
            return await authManager.resendVerificationEmail(email);
        } catch (error) {
            console.error("Resend verification error:", error);
            return { success: false, error: 'Failed to resend verification email. Please try again.' };
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Logout function
    const logout = useCallback(async () => {
        try {
            setIsLoading(true);
            await authManager.logout();
            setIsLoggedIn(false);
            setUser(null);
            refreshWixClient();
        } catch (error) {
            console.error("Logout error:", error);
            // Force logout even if API call fails
            setIsLoggedIn(false);
            setUser(null);
            refreshWixClient();
        } finally {
            setIsLoading(false);
        }
    }, [refreshWixClient]);

    // Initial auth check
    useEffect(() => {
        initializeAuth();
    }, [initializeAuth]);

    // Listen for storage changes (for cross-tab auth sync)
    useEffect(() => {
        const handleStorageChange = (e: StorageEvent) => {
            if (e.key === 'refreshToken' || e.key === null) {
                initializeAuth();
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [initializeAuth]);

    // Listen for cookie changes to refresh client
    useEffect(() => {
        const handleCookieChange = () => {
            console.log("Cookie change detected, refreshing auth state...");
            refreshWixClient();
            initializeAuth();
        };

        window.addEventListener('cookieChange', handleCookieChange);
        return () => window.removeEventListener('cookieChange', handleCookieChange);
    }, [refreshWixClient, initializeAuth]);

    // Handle OAuth callback
    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');
        const error = urlParams.get('error');

        if (error) {
            console.error("OAuth error:", error);
            setIsLoading(false);
            return;
        }

        if (code) {
            const handleOAuthCallback = async () => {
                try {
                    setIsLoading(true);
                    
                    // Refresh auth state as Wix should handle the rest
                    await initializeAuth();
                    
                    // Clean up URL
                    window.history.replaceState({}, document.title, window.location.pathname);
                } catch (error) {
                    console.error("OAuth callback error:", error);
                } finally {
                    setIsLoading(false);
                }
            };

            handleOAuthCallback();
        }
    }, [initializeAuth]);

    const contextValue: AuthContextType = {
        wixClient: currentClient,
        isLoggedIn,
        isLoading,
        user,
        login,
        register,
        logout,
        refreshAuthState,
        refreshUserData,
        sendPasswordResetEmail,
        verifyEmail,
        resendVerificationEmail
    };

    return (
        <WixClientContext.Provider value={contextValue}>
            {children}
        </WixClientContext.Provider>
    );
};
