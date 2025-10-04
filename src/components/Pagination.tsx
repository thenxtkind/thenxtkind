"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

const Pagination = ({
                        currentPage,
                        hasPrev,
                        hasNext,
                    }: {
    currentPage: number;
    hasPrev: boolean;
    hasNext: boolean;
}) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { replace } = useRouter();

    const createPageUrl = (pageNumber: number) => {
        const params = new URLSearchParams(searchParams);
        params.set("page", pageNumber.toString());
        replace(`${pathname}?${params.toString()}`);
    };

    return (
        <div className="mt-8 sm:mt-12 flex justify-between w-full gap-4">
            <button
                className="rounded-lg sm:rounded-md bg-[#414143] text-white px-3 sm:px-4 py-2 sm:p-2 text-xs sm:text-sm w-20 sm:w-24 cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-200 hover:bg-[#2a2a2c] transition-colors duration-200"
                disabled={!hasPrev}
                onClick={() => createPageUrl(currentPage - 1)}
            >
                Previous
            </button>
            <button
                className="rounded-lg sm:rounded-md bg-[#414143] text-white px-3 sm:px-4 py-2 sm:p-2 text-xs sm:text-sm w-20 sm:w-24 cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-200 hover:bg-[#2a2a2c] transition-colors duration-200"
                disabled={!hasNext}
                onClick={() => createPageUrl(currentPage + 1)}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
