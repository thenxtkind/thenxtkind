"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { useWixClient } from "@/hooks/useWixClientContext";
import { useCartStore } from "@/hooks/useCartStore";
import { useCookieAuth } from "@/hooks/useCookieAuth";
import { User, ShoppingCart, LogOut, UserCircle } from "lucide-react";

const NavIcons = () => {
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const router = useRouter();
    const pathname = usePathname();

    const { wixClient, logout, user } = useWixClient();
    const { isLoggedIn: cookieIsLoggedIn, isLoading: cookieIsLoading } = useCookieAuth();

    const dropdownRef = useRef<HTMLDivElement>(null);
    
    const handleProfile = () => {
        if (!cookieIsLoggedIn) {
            router.push("/login");
        } else {
            setIsProfileOpen(!isProfileOpen);
        }
    };

    // Close dropdown on outside click
    useEffect(() => {
        if (!isProfileOpen) return;
        function handleClick(e: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsProfileOpen(false);
            }
        }
        window.addEventListener("mousedown", handleClick);
        return () => window.removeEventListener("mousedown", handleClick);
    }, [isProfileOpen]);

    // Close dropdown on navigation
    useEffect(() => {
        setIsProfileOpen(false);
    }, [pathname]);

    const handleLogout = async () => {
        try {
            setIsLoading(true);
            await logout();
            setIsProfileOpen(false);
            router.push('/');
        } catch (error) {
            console.error("Logout error:", error);
            setIsLoading(false);
            setIsProfileOpen(false);
            // Fallback logout - just redirect to home
            router.push('/');
        }
    };

    const { counter, getCart } = useCartStore();

    useEffect(() => {
        // Only try to get cart if user is logged in
        if (cookieIsLoggedIn) {
            getCart(wixClient);
        }
    }, [wixClient, getCart, cookieIsLoggedIn]);


    // Get user display name
    const getUserDisplayName = () => {
        if (user?.contact?.firstName && user?.contact?.lastName) {
            return `${user.contact.firstName} ${user.contact.lastName}`;
        }
        if (user?.contact?.firstName) {
            return user.contact.firstName;
        }
        if (user?.loginEmail) {
            return user.loginEmail.split('@')[0];
        }
        return "User";
    };

    return (
        <div className="flex items-center gap-2 relative">
            {/* Profile Icon */}
            <div className="relative">
                <button
                    onClick={handleProfile}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 group"
                    disabled={cookieIsLoading}
                >
                    {cookieIsLoading ? (
                        <div className="w-6 h-6 border-2 border-gray-300 border-t-[#7ED957] rounded-full animate-spin"></div>
                    ) : cookieIsLoggedIn ? (
                        <UserCircle className="w-6 h-6 text-gray-700 transition-transform duration-200 group-hover:scale-105" />
                    ) : (
                        <User className="w-6 h-6 text-gray-700 transition-transform duration-200 group-hover:scale-105" />
                    )}
                </button>
                {cookieIsLoggedIn && !cookieIsLoading && (
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-[#7ED957] rounded-full border-2 border-white"></div>
                )}
            </div>
            
            {/* Profile Dropdown */}
            {isProfileOpen && cookieIsLoggedIn && (
                <div ref={dropdownRef} className="absolute p-4 rounded-xl top-12 right-0 bg-white text-sm shadow-lg border border-gray-100 z-20 min-w-[200px] flex flex-col">
                    <div className="flex items-center gap-3 mb-4 pb-4 border-b border-gray-100">
                        <UserCircle className="w-10 h-10 text-gray-400" />
                        <div className="min-w-0 flex-1">
                            <p className="font-medium text-gray-900 truncate">{getUserDisplayName()}</p>
                            <p className="text-xs text-gray-500 truncate">{user?.loginEmail}</p>
                        </div>
                    </div>
                    <Link 
                        href="/profile" 
                        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 text-gray-700 hover:text-[#7ED957] transition-colors duration-200"
                    >
                        <User className="w-4 h-4" />
                        Profile
                    </Link>
                    <button
                        className="flex items-center gap-2 mt-2 px-3 py-2 text-left rounded-lg hover:bg-red-50 text-gray-700 hover:text-red-600 transition-colors duration-200"
                        onClick={handleLogout}
                        disabled={isLoading}
                    >
                        <LogOut className="w-4 h-4" />
                        {isLoading ? "Logging out..." : "Logout"}
                    </button>
                </div>
            )}
            
            {/* Cart Icon */}
            <button
                className="relative p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 group"
                onClick={() => router.push('/cart')}
            >
                <ShoppingCart className="w-6 h-6 text-gray-700 transition-transform duration-200 group-hover:scale-105" />
                {counter > 0 && (
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#7ED957] rounded-full text-white text-xs flex items-center justify-center font-medium shadow-sm">
                        {counter}
                    </div>
                )}
            </button>
        </div>
    );
};

export default NavIcons;