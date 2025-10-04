import Image from "next/image";
import { Suspense } from "react";
import Filter from "@/components/Filter";
import ProductList from "@/components/ProductList";
import ProductListSkeleton from "@/components/ProductListSkeleton";
import CTA from "@/components/CTA";
import {wixClientServer} from "@/lib/wixClientServer";

type SearchParams = Promise<{
    name?: string;
    min?: number;
    max?: number;
    page?: string;
    sort?: string;
}>

const ListPage = async ({ searchParams }: { searchParams: SearchParams }) => {
    const catParams = await searchParams; 
    const wixClient = await wixClientServer();

    const cat = await wixClient.collections.getCollectionBySlug("all-products");

    return (
        <div className="scroll-smooth text-gray-800 font-sans pt-14 sm:pt-16">
            {/* Hero Section */}
            <section className="min-h-[50vh] sm:min-h-[40vh] flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 xl:px-24 bg-gradient-to-r from-green-50 to-blue-50 py-8 sm:py-12 lg:py-16">
                <div className="w-full md:w-2/3 text-center md:text-left">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-4 sm:mb-6">
                        <span className="text-black">The....</span><br /> <span className="text-[#7ED957]"> &nbsp; &nbsp; &nbsp; Shelf!</span>
                    </h1>
                    <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto md:mx-0">
                        Scientifically crafted nutrition for hustlers who demand performance without compromise. Find your ideal flavor and fuel your ambitions.
                    </p>
                </div>
                <div className="w-full md:w-1/3 mt-6 sm:mt-8 md:mt-0 flex justify-center">
                    <Image 
                        src="/nxtProduct_vanilla.png" 
                        alt="NXTKIND Products" 
                        width={200} 
                        height={200} 
                        className="w-32 sm:w-40 lg:w-48 h-auto"
                    />
                </div>
            </section>

            {/* Products Section */}
            <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
                <div className="max-w-6xl mx-auto">
                    

                    {/* Filter Section */}
                    <div className="mb-8 sm:mb-12">
                        <div className="bg-gray-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gray-100">
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">Refine Your Selection</h3>
                            <Filter/>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="bg-white rounded-xl sm:rounded-2xl">
                        <Suspense fallback={<ProductListSkeleton />}>
                            <ProductList
                                categoryId={
                                    cat.collection?._id || "00000000-000000-000000-000000000001"
                                }
                                searchParams={catParams}
                            />
                        </Suspense>
                    </div>
                </div>
            </section>



            {/* Flavor Guide
            <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 xl:px-24">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-12 sm:mb-16">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
                            Find Your Perfect Flavor
                        </h2>
                        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                            Each flavor is crafted to deliver the same complete nutrition with unique taste profiles to suit your preferences.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                        <div className="bg-gray-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                            <div className="text-center">
                                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">☕</div>
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">HYPERBEAN</h3>
                                <p className="text-gray-600 text-xs sm:text-sm">Rich, bold flavor with natural coffee notes for coffee lovers.</p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                            <div className="text-center">
                                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🍫</div>
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">DARKCODE</h3>
                                <p className="text-gray-600 text-xs sm:text-sm">Smooth, indulgent chocolate taste that satisfies your sweet cravings.</p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                            <div className="text-center">
                                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🍦</div>
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">WHITENOISE</h3>
                                <p className="text-gray-600 text-xs sm:text-sm">Classic vanilla flavor that&apos;s versatile and universally loved.</p>
                            </div>
                        </div>

                        <div className="bg-gray-50 p-4 sm:p-6 rounded-xl sm:rounded-2xl border border-gray-200 hover:shadow-lg transition-shadow duration-300">
                            <div className="text-center">
                                <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🌾</div>
                                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">ZERONOTE</h3>
                                <p className="text-gray-600 text-xs sm:text-sm">Pure nutrition without any flavor, perfect for smoothies and recipes.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section> */}

            {/* CTA Section */}
            <section className="bg-gradient-to-br from-[#7ED957] via-green-500 to-emerald-600 text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 xl:px-24">
                <div className="max-w-6xl mx-auto">
                    <CTA 
                        heading="Ready to Transform Your Nutrition?"
                        description="Join thousands of hustlers who have already upgraded their nutrition game with NXTKIND's scientifically formulated meal replacement."
                        buttonText="Start Your Journey Today"
                        className="text-white"
                    />
                </div>
            </section>
        </div>
    )
}

export default ListPage