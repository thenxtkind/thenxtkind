'use client';

import {useState, ReactNode} from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MenuItem {
    label: string;
    href: string;
    icon?: ReactNode;
}

interface MenuProps {
    menuItems: MenuItem[];
}

export default function Menu({ menuItems }: MenuProps) {
    const [open, setOpen] = useState<boolean>(false);
    const pathname = usePathname();

    return (
        <div className="relative">
            <button 
                onClick={() => setOpen((prev) => !prev)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 group"
            >
                <Image 
                    src='/menu.png' 
                    alt='Menu' 
                    width={24} 
                    height={24} 
                    className='w-6 h-6 transition-transform duration-200 group-hover:scale-105'
                />
            </button>
            {open && (
                <>
                    {/* Backdrop */}
                    <div 
                        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
                        onClick={() => setOpen(false)}
                    />
                    {/* Menu */}
                    <div className='fixed bg-white/95 backdrop-blur-md text-gray-900 left-0 top-14 sm:top-16 w-full h-[calc(100vh-56px)] sm:h-[calc(100vh-64px)] flex flex-col items-center justify-center gap-8 text-lg sm:text-xl z-50 shadow-lg border-t border-gray-100'>
                        {menuItems.map((item, idx) => {
                            const isActive = pathname === item.href;
                            return (
                                <Link 
                                    key={idx} 
                                    href={item.href} 
                                    onClick={() => setOpen(false)}
                                    className={`px-6 py-3 rounded-full font-medium transition-all duration-200 ${
                                        isActive 
                                            ? 'text-[#7ED957] bg-green-50' 
                                            : 'text-gray-700 hover:text-[#7ED957] hover:bg-gray-50'
                                    }`}
                                >
                                    {item.icon}{item.label}
                                </Link>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    )
}