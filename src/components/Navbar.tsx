'use client';

import Link from "next/link";
import Menu from "@/components/Menu";
import SearchBar from "@/components/SearchBar";
import Image from "next/image";
//import NavIcons from "@/components/NavIcons";
import { usePathname } from "next/navigation";
//import { ShoppingCart } from "lucide-react";

const menuItems = [
    {label: 'Shop', href: '/list'},
    {label: 'Science', href: '/science'},
    {label: 'About Us', href: '/about'},
    {label: 'Blog', href: '/blogs'},
    {label: 'Contact', href: '/contact'},
];

export default function Navbar() {
    const pathname = usePathname();

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18">
                    {/* Mobile Logo */}
                    <div className="flex items-center lg:hidden">
                        <Link href="/" className="flex items-center group">
                            <Image 
                                src="/nxt-logo.png" 
                                alt="NXTKIND" 
                                width={120}
                                height={32}
                                className="h-8 w-auto transition-transform duration-200 group-hover:scale-105"
                                priority={true}
                                quality={90}
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center justify-between w-full">
                        {/* Left Section - Logo and Navigation */}
                        <div className="flex items-center space-x-12">
                            {/* Logo */}
                            <Link href="/" className="flex items-center group">
                                <Image 
                                    src="/nxt-logo.png" 
                                    alt="NXTKIND" 
                                    width={160}
                                    height={48}
                                    className="h-10 w-auto transition-transform duration-200 group-hover:scale-105"
                                    priority={true}
                                    quality={90}
                                />
                            </Link>

                            {/* Navigation Links */}
                            <div className="flex items-center space-x-1 xl:space-x-2">
                                {menuItems.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link 
                                            key={item.label} 
                                            href={item.href}
                                            className={`relative px-3 xl:px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                                                isActive 
                                                    ? 'text-[#7ED957] bg-green-50' 
                                                    : 'text-gray-700 hover:text-[#7ED957] hover:bg-gray-50'
                                            }`}
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Section - Search and Icons */}
                        <div className="flex items-center space-x-4">
                            {/* Search Bar */}
                            <div className="hidden xl:block">
                                <SearchBar />
                            </div>

                            {/* Navigation Icons */}
                            {/*<NavIcons />*/}
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="lg:hidden">
                        <Menu menuItems={menuItems} />
                    </div>
                </div>
            </div>
        </nav>
    );
}