import Image from 'next/image';
import { LogoTicker } from './LogoTicker';
import Link from 'next/link';
import { wixClientServer } from "@/lib/wixClientServer";

// Function to get product slugs from database
async function getProductSlugs() {
    try {
        const wixClient = await wixClientServer();
        const products = await wixClient.products.queryProducts().find();
        
        // Create a mapping of product names to slugs
        const slugMap: { [key: string]: string } = {};
        
        products.items.forEach((product) => {
            if (product.name && product.slug) {
                // Map product names to their slugs with more flexible matching
                const productName = product.name.toLowerCase();
                
                // More comprehensive matching for different naming conventions
                if (productName.includes('unflavored') || productName.includes('unflavoured') || productName.includes('plain') || productName.includes('natural')) {
                    slugMap['ZERONOTE'] = product.slug;
                } else if (productName.includes('chocolate') || productName.includes('cocoa') || productName.includes('dark')) {
                    slugMap['DARKCODE'] = product.slug;
                } else if (productName.includes('vanilla') || productName.includes('cream')) {
                    slugMap['WHITENOISE'] = product.slug;
                } else if (productName.includes('coffee') || productName.includes('mocha') || productName.includes('espresso')) {
                    slugMap['HYPERBEAN'] = product.slug;
                }
            }
        });
        
        console.log('Product slug mapping:', slugMap); // Debug log
        return slugMap;
    } catch (error) {
        console.error('Error fetching product slugs:', error);
        // Return fallback mapping for static generation
        return {
            'ZERONOTE': 'vanilla-coffee-flavour',
            'DARKCODE': 'chocolate-flavour', 
            'WHITENOISE': 'hazlenut-flavour',
            'HYPERBEAN': 'hyperbean-red-flavour'
        };
    }
}

export default async function BlendShowcase() {
    const productSlugs = await getProductSlugs();

    const blends = [
        { 
            flavor: 'ZERONOTE', 
            subtitle: 'Pure & Natural',
            description: 'Unflavored perfection for those who prefer pure nutrition without any additives.',
            color: 'text-[#7ED957]', 
            bgColor: 'bg-green-50',
            borderColor: 'border-green-200',
            image: '/nxtProduct_unflavoured.png', 
            url: productSlugs['ZERONOTE'] ? `/${productSlugs['ZERONOTE']}` : '/list?name=unflavored'
        },
        { 
            flavor: 'DARKCODE', 
            subtitle: 'Rich & Indulgent',
            description: 'Smooth chocolate flavor that satisfies your sweet cravings while fueling your body.',
            color: 'text-amber-800', 
            bgColor: 'bg-amber-50',
            borderColor: 'border-amber-200',
            image: '/nxtProduct_chocolate.png', 
            url: productSlugs['DARKCODE'] ? `/${productSlugs['DARKCODE']}` : '/list?name=chocolate'
        },
        { 
            flavor: 'WHITENOISE', 
            subtitle: 'Smooth & Creamy',
            description: 'Delicate vanilla notes that make every sip a delightful experience.',
            color: 'text-cyan-600', 
            bgColor: 'bg-cyan-50',
            borderColor: 'border-cyan-200',
            image: '/nxtProduct_vanilla.png', 
            url: productSlugs['WHITENOISE'] ? `/${productSlugs['WHITENOISE']}` : '/list?name=vanilla'
        },
        { 
            flavor: 'HYPERBEAN', 
            subtitle: 'Bold & Energizing',
            description: 'Rich coffee flavor that gives you the perfect boost to power through your day.',
            color: 'text-red-600', 
            bgColor: 'bg-red-50',
            borderColor: 'border-red-200',
            image: '/nxtProduct_coffee.png', 
            url: productSlugs['HYPERBEAN'] ? `/${productSlugs['HYPERBEAN']}` : '/list?name=coffee'
        },
    ];

    return (
        <section className="relative bg-white py-16 sm:py-20 lg:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12 sm:mb-16 lg:mb-20">
                    <h1 className="text-12xl sm:text-8xl md:text-10xl lg:text-12xl xl:text-12xl font-bold text-gray-900 mb-3 sm:mb-4 lg:mb-6 leading-[12vh]">
                        Discover Your <br/>
                        <span className="text-[#7ED957]">Perfect</span> Blend.
                    </h1>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8 mb-12 sm:mb-16 lg:mb-20">
                    {blends.map((blend, index) => (
                        <Link 
                            key={index} 
                            href={blend.url} 
                            className="group block"
                        >
                            <div className="relative">
                                {/* Product Image */}
                                <div className="relative h-32 sm:h-40 md:h-48 lg:h-56 overflow-hidden">
                                    <Image 
                                        src={blend.image} 
                                        alt={blend.flavor} 
                                        width={300} 
                                        height={300} 
                                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300 ease-out" 
                                    />
                                </div>
                                
                                {/* Product Name Below Image */}
                                <div className="text-center mt-4">
                                    <h3 className="text-black font-medium text-lg sm:text-xl">
                                        {blend.flavor.charAt(0).toUpperCase() + blend.flavor.slice(1).toLowerCase()}
                                    </h3>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                

                {/* LogoTicker Section */}
                <div className="text-center">
                    <div className="mb-4 sm:mb-6 lg:mb-8">
                        <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-1 sm:mb-2 leading-tight">Trusted by Professionals</h4>
                        <p className="text-xs sm:text-sm lg:text-base text-gray-600 px-4">Join thousands of hustlers who have transformed their nutrition with NXTKIND</p>
                    </div>
                    <div className="bg-transparent">
                        <LogoTicker />
                    </div>
                </div>
            </div>
        </section>
    );
}