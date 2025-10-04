"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const Filter = () => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { replace } = useRouter();
    const [minPrice, setMinPrice] = useState(searchParams.get("min") || "");
    const [maxPrice, setMaxPrice] = useState(searchParams.get("max") || "");

    const handleFilterChange = (
        e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
    ) => {
        const { name, value } = e.target;
        const params = new URLSearchParams(searchParams);
        
        if (value) {
            params.set(name, value);
        } else {
            params.delete(name);
        }
        
        replace(`${pathname}?${params.toString()}`);
    };

    const handlePriceFilter = () => {
        const params = new URLSearchParams(searchParams);
        
        if (minPrice) {
            params.set("min", minPrice);
        } else {
            params.delete("min");
        }
        
        if (maxPrice) {
            params.set("max", maxPrice);
        } else {
            params.delete("max");
        }
        
        replace(`${pathname}?${params.toString()}`);
    };

    const clearFilters = () => {
        setMinPrice("");
        setMaxPrice("");
        replace(pathname);
    };

    return (
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 sm:gap-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full lg:w-auto">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 w-full sm:w-auto">
                        <label className="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">Price Range:</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="number"
                                name="min"
                                placeholder="Min ₹"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                className="w-20 sm:w-24 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7ED957] focus:border-transparent"
                            />
                            <span className="text-gray-500 text-sm">-</span>
                            <input
                                type="number"
                                name="max"
                                placeholder="Max ₹"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                className="w-20 sm:w-24 px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7ED957] focus:border-transparent"
                            />
                            <button
                                onClick={handlePriceFilter}
                                className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#7ED957] text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200 whitespace-nowrap"
                            >
                                Apply
                            </button>
                        </div>
                    </div>
                    
                    {(minPrice || maxPrice) && (
                        <button
                            onClick={clearFilters}
                            className="px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200 whitespace-nowrap"
                        >
                            Clear Filters
                        </button>
                    )}
                </div>
                
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 w-full lg:w-auto">
                    <label className="text-xs sm:text-sm font-medium text-gray-700 whitespace-nowrap">Sort by:</label>
                    <select
                        name="sort"
                        className="w-full sm:w-auto px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#7ED957] focus:border-transparent bg-white"
                        onChange={handleFilterChange}
                        value={searchParams.get("sort") || ""}
                    >
                        <option value="">Featured</option>
                        <option value="asc price">Price: Low to High</option>
                        <option value="desc price">Price: High to Low</option>
                        <option value="desc lastUpdated">Newest First</option>
                        <option value="asc lastUpdated">Oldest First</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default Filter;
