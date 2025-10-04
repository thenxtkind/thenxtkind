import { wixClientServer } from "@/lib/wixClientServer";
import { products } from "@wix/stores";
import Image from "next/image";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import Pagination from "./Pagination";

interface SearchParams {
    name?: string;
    min?: number;
    max?: number;
    page?: string;
    sort?: string;
}

type SortableFields = "_id" | "name" | "slug" | "sku" | "productType" | "price" | "priceData.price" | "numericId" | "lastUpdated";

const PRODUCT_PER_PAGE = 4;

const ProductList = async ({
    categoryId,
    limit,
    searchParams,
}: {
    categoryId: string;
    limit?: number;
    searchParams: SearchParams;
}) => {
    const wixClient = await wixClientServer();

    // Build base query without search filter
    const productQuery = wixClient.products
        .queryProducts()
        .eq("collectionIds", categoryId)
        .gt("priceData.price", searchParams?.min || 0)
        .lt("priceData.price", searchParams?.max || 999999);

    // If search term is provided, fetch more products for partial matching
    const searchTerm = searchParams?.name?.trim();
    let res;
    
    if (searchTerm && searchTerm !== "") {
        // Fetch more products to allow for partial matching
        const searchQuery = productQuery
            .limit(50) // Fetch more products for partial matching
            .skip(
                searchParams?.page
                    ? parseInt(searchParams.page) * (limit || PRODUCT_PER_PAGE)
                    : 0
            );
        
        const searchResults = await searchQuery.find();
        
        // Filter products for partial matches (case-insensitive)
        const filteredItems = searchResults.items.filter((product: products.Product) =>
            product.name?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        // Create a new result object with filtered items
        res = {
            ...searchResults,
            items: filteredItems.slice(0, limit || PRODUCT_PER_PAGE),
            totalCount: filteredItems.length,
            hasPrev: () => searchParams?.page ? parseInt(searchParams.page) > 0 : false,
            hasNext: () => filteredItems.length > (limit || PRODUCT_PER_PAGE),
            currentPage: searchParams?.page ? parseInt(searchParams.page) : 0
        };
    } else {
        // No search term, use normal pagination
        const paginatedQuery = productQuery
            .limit(limit || PRODUCT_PER_PAGE)
            .skip(
                searchParams?.page
                    ? parseInt(searchParams.page) * (limit || PRODUCT_PER_PAGE)
                    : 0
            );
        
        res = await paginatedQuery.find();
    }

    if (searchParams?.sort) {
        const [sortType, sortBy] = searchParams.sort.split(" ");

        if (sortType === "asc") {
            productQuery.ascending(sortBy as SortableFields);
        }
        if (sortType === "desc") {
            productQuery.descending(sortBy as SortableFields);
        }
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {res.items.map((product: products.Product) => (
                <Link 
                    key={product._id}
                    href={"/" + product.slug}
                    className="group block"
                >
                    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 ease-in-out group-hover:scale-105 h-full overflow-hidden flex flex-col">
                        {/* Product Image */}
                        <div className="relative h-48 sm:h-56 lg:h-64 bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6">
                            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
                            <Image
                                src={product.media?.mainMedia?.image?.url || "/product-img.png"}
                                alt={product.name || "Product"}
                                width={300}
                                height={300}
                                className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300 ease-in-out"
                            />
                        </div>

                        {/* Product Info */}
                        <div className="p-4 sm:p-6 flex flex-col flex-grow">
                            <div className="mb-3">
                                <h3 className="text-12xl sm:text-8xl md:text-10xl lg:text-12xl xl:text-12xl font-bold text-gray-900 mb-1 line-clamp-2">
                                    {product.name}
                                </h3>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wide">
                                        Premium Nutrition
                                    </span>
                                    <span className="font-bold text-lg sm:text-xl text-[#7ED957]">
                                        ₹{Number(product.priceData?.price || 0).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                            
                            {product.additionalInfoSections && (
                                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-4 flex-grow">
                                    {DOMPurify.sanitize(
                                        product.additionalInfoSections.find(
                                            (section: products.AdditionalInfoSection) => section.title === "shortDesc"
                                        )?.description || "Premium nutrition blend for optimal performance."
                                    ).replace(/<[^>]*>/g, '')}
                                </p>
                            )}

                            {/* CTA Button */}
                            <div className="inline-flex items-center justify-center w-full py-2.5 sm:py-3 px-4 bg-green-50 text-[#7ED957] rounded-lg sm:rounded-xl font-semibold text-xs sm:text-sm group-hover:bg-green-100 transition-colors duration-200 mt-auto">
                                View Details
                                <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </Link>
            ))}
            {(searchParams?.name || searchParams?.min || searchParams?.max) && (
                <Pagination
                    currentPage={res.currentPage || 0}
                    hasPrev={res.hasPrev()}
                    hasNext={res.hasNext()}
                />
            )}
        </div>
    );
};

export default ProductList;
