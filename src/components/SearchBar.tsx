'use client';

import Image from "next/image";
import {useRouter} from "next/navigation";
import { useState } from "react";

export default function SearchBar() {
    const router = useRouter();
    const [isFocused, setIsFocused] = useState(false);

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get("search") as string;

        if(name && name.trim()) {
            router.push(`/list?name=${encodeURIComponent(name.trim())}`);
            console.log('===========Search for==============', name.trim());
        }
    }

    return (
        <form 
            className={`flex items-center gap-3 transition-all duration-200 bg-gray-50 border-2 rounded-full px-4 py-2.5 flex-1 max-w-md ${
                isFocused 
                    ? 'bg-white border-[#7ED957] shadow-md' 
                    : 'border-transparent hover:bg-gray-100'
            }`} 
            onSubmit={handleSearch}
        >
            <div className="flex items-center justify-center w-5 h-5 text-gray-400">
                <Image 
                    src='/search.png' 
                    alt='search' 
                    width={16} 
                    height={16} 
                    className="w-4 h-4"
                />
            </div>
            <input 
                type='text' 
                name='search' 
                placeholder='Search products...'  
                className='flex-1 bg-transparent outline-none text-sm placeholder-gray-500'
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
            />
        </form>
    )
}