"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useCallback } from "react";

const slides = [
    {
        id: 1,
        title: "The Efficiency Paradox",
        description: "Why Optimizing Your Nutrition Is the New Luxury",
        img: "/the-efficiency-paradox.jpeg",
        url: "/blogs/the-efficiency-paradox",
        bg: "bg-gradient-to-br from-amber-50 via-orange-50 to-red-50",
    },
    {
        id: 2,
        title: "Tiny but Lit!",
        description: "How Macronutrients Secretly Run the Whole Show",
        img: "/macro-nutrients.jpg",
        url: "/blogs/tiny-but-lit",
        bg: "bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50",
    },
    {
        id: 3,
        title: "Fats don't make you fat",
        description: "Discover why healthy fats are essential for brain function",
        img: "/fats-not-fat.jpg",
        url: "/blogs/fat-that-dont-make-you-fat",
        bg: "bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50",
    },
];

const Slider = () => {
    const [current, setCurrent] = useState(0);
    const [imageAspectRatio, setImageAspectRatio] = useState<number | null>(null);

    // Calculate aspect ratio when image loads
    const handleImageLoad = useCallback((naturalWidth: number, naturalHeight: number) => {
        const aspectRatio = naturalWidth / naturalHeight;
        setImageAspectRatio(aspectRatio);
    }, []);

    // Calculate dynamic height based on aspect ratio
    const getDynamicHeight = useCallback(() => {
        if (!imageAspectRatio) return "60vh"; // fallback height
        
        if (typeof window === 'undefined') return "60vh";
        
        // Calculate height based on viewport width and image aspect ratio
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        
        // Set reasonable min/max bounds based on screen size
        const minHeight = viewportWidth < 640 ? 250 : 300; // Smaller min height on mobile
        
        // Different max heights for different screen sizes
        let maxHeight;
        if (viewportWidth >= 1280) { // xl screens
            maxHeight = viewportHeight * 0.8; // 80vh
        } else if (viewportWidth >= 1024) { // lg screens
            maxHeight = viewportHeight * 0.7; // 70vh
        } else {
            maxHeight = viewportHeight * 0.6; // 60vh for smaller screens
        }
        
        // Calculate the ideal height based on image aspect ratio
        const idealHeight = viewportWidth / imageAspectRatio;
        
        // Use the smaller of ideal height or max height to prevent overflow
        const finalHeight = Math.max(minHeight, Math.min(idealHeight, maxHeight));
        return `${finalHeight}px`;
    }, [imageAspectRatio]);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    // Handle window resize to recalculate height
    useEffect(() => {
        const handleResize = () => {
            if (imageAspectRatio) {
                // Force re-render to recalculate height
                setImageAspectRatio(prev => prev);
            }
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [imageAspectRatio]);

    return (
        <section 
            className="relative overflow-hidden mt-14 sm:mt-16"
            style={{ 
                height: imageAspectRatio ? getDynamicHeight() : "70vh",
                minHeight: "300px",
                maxHeight: "80vh"
            }}
        >
            {/* Hero Carousel */}
            <div className="relative h-full">
                <div
                    className="flex h-full transition-all duration-700 ease-in-out"
                    style={{ 
                        transform: `translateX(-${current * 100}vw)`,
                        width: `${slides.length * 100}vw`
                    }}
                >
                    {slides.map((slide, index) => (
                        <div
                            className="w-screen h-full relative flex-shrink-0 overflow-hidden"
                            key={slide.id}
                        >
                            <Link href={slide.url} className="block h-full w-full relative group">
                                <Image
                                    src={slide.img}
                                    alt={slide.title}
                                    fill
                                    sizes="100vw"
                                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                                    priority={index === 0}
                                    quality={90}
                                    onLoad={(e) => {
                                        const img = e.target as HTMLImageElement;
                                        handleImageLoad(img.naturalWidth, img.naturalHeight);
                                    }}
                                />
                                
                                {/* Material Design Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                                
                                {/* Content Overlay */}
                                <div className="absolute inset-0 flex items-end">
                                    <div className="w-full px-4 sm:px-6 md:px-8 lg:px-16 pb-8 sm:pb-12 md:pb-16 lg:pb-20 xl:pb-24">
                                        <div className="max-w-4xl">
                                            {/* Title and Description for Mobile */}
                                            <div className="mb-4 sm:mb-6">
                                                <h1 className="text-12xl sm:text-8xl md:text-10xl lg:text-12xl xl:text-12xl font-bold text-white mb-2 sm:mb-3 leading-tight">
                                                    {slide.title}
                                                </h1>
                                                <p className="text-sm sm:text-base md:text-lg text-white/90 leading-relaxed hidden sm:block">
                                                    {slide.description}
                                                </p>
                                            </div>
                                            
                                            {/* CTA Button */}
                                            <button className="inline-flex items-center px-4 sm:px-6 py-2.5 sm:py-3 bg-white text-gray-900 font-semibold rounded-full hover:bg-gray-100 transition-all duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base">
                                                Read Article
                                                <svg className="w-3 h-3 sm:w-4 sm:h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>

            {/* Material Design Navigation Indicators */}
            <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="flex items-center space-x-1.5 sm:space-x-2 bg-black/20 backdrop-blur-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2">
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            type="button"
                            aria-label={`Go to slide ${index + 1}`}
                            className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                                current === index 
                                    ? "w-6 sm:w-8 bg-white scale-100" 
                                    : "w-1.5 sm:w-2 bg-white/60 hover:bg-white/80 scale-90"
                            }`}
                            onClick={() => setCurrent(index)}
                        />
                    ))}
                </div>
            </div>

            {/* Progress Indicator */}
            <div 
                className="absolute bottom-0 left-0 w-full h-0.5 sm:h-1 bg-black/20"
                role="progressbar"
                aria-valuenow={current + 1}
                aria-valuemin={1}
                aria-valuemax={slides.length}
                aria-label="Slide progress"
            >
                <div 
                    className="h-full bg-white transition-all duration-5000 ease-linear"
                    style={{ width: `${((current + 1) / slides.length) * 100}%` }}
                />
            </div>
        </section>
    );
};

export default Slider;
