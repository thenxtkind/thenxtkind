import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { BsThreads, BsTwitterX } from 'react-icons/bs';
import Image from 'next/image';
import Link from 'next/link';

// Home
// Shop
// Science
// About Us
// Blog 

 
const Footer = () => {
    return (
        <footer className="mb-0 bg-white px-4 sm:px-6 lg:px-8 xl:px-16 2xl:px-32">
            {/* Tagline */}
            <div className="text-lg sm:text-xl md:text-2xl text-gray-800 mb-3 sm:mb-4 text-center sm:text-left">
               
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gray-300 mb-6 sm:mb-8"></div>

            <div className="flex flex-col">
                {/* Footer Columns */}
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 text-sm text-gray-600">
                    {/* Quick Navigation */}
                    <div>
                        <h4 className="font-medium text-gray-700 mb-2 sm:mb-3">Quick Navigation</h4>
                        <ul className="space-y-1 sm:space-y-2">
                            <li><Link href="/" className="hover:text-[#7ED957] transition-colors duration-200">Home</Link></li>
                            <li><Link href="/list" className="hover:text-[#7ED957] transition-colors duration-200">Shop</Link></li>

                            <li><Link href="/science" className="hover:text-[#7ED957] transition-colors duration-200">Science</Link></li>
                            <li><Link href="/about" className="hover:text-[#7ED957] transition-colors duration-200">About Us</Link></li>
                            <li><Link href="/blogs" className="hover:text-[#7ED957] transition-colors duration-200">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Customer Support */}
                    <div>
                        <h4 className="font-medium text-gray-700 mb-2 sm:mb-3">Customer Support</h4>
                        <ul className="space-y-1 sm:space-y-2">
                            <li><Link href="/faq" className="hover:text-[#7ED957] transition-colors duration-200">FAQ</Link></li>
                            {/* <li><Link href="/shipping-returns" className="hover:text-[#7ED957] transition-colors duration-200">Shipping & Returns</Link></li> */}
                            <li><Link href="/privacy-policy" className="hover:text-[#7ED957] transition-colors duration-200">Privacy Policy</Link></li>
                            <li><Link href="/terms-conditions" className="hover:text-[#7ED957] transition-colors duration-200">Terms & Conditions</Link></li>
                        </ul>
                    </div>

                    {/* Contact Details */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <h4 className="font-medium text-gray-700 mb-2 sm:mb-3">Contact Details</h4>
                        <p className="mb-1 text-sm sm:text-base">listen@nxtkind.com</p>
                        <p className="mb-3 sm:mb-4 text-sm sm:text-base">+91 99867 64339</p>
                        <div className="flex space-x-4 text-lg sm:text-xl text-gray-700">
                            <Link href="https://www.instagram.com/nxtkind/" target="_blank" rel="noopener noreferrer">
                                <FaInstagram className="hover:text-[#7ED957] transition-colors duration-200 cursor-pointer" />
                            </Link>
                            <Link href="https://www.facebook.com/profile.php?id=61573007835887" target="_blank" rel="noopener noreferrer">
                                <FaFacebookF className="hover:text-[#7ED957] transition-colors duration-200 cursor-pointer" />
                            </Link>
                            <Link href="https://www.threads.com/@nxtkind" target="_blank" rel="noopener noreferrer">
                                <BsThreads className="hover:text-[#7ED957] transition-colors duration-200 cursor-pointer" />
                            </Link>
                            <Link href="https://x.com/Nxtkind" target="_blank" rel="noopener noreferrer">
                                <BsTwitterX className="hover:text-[#7ED957] transition-colors duration-200 cursor-pointer" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Centered Logo */}
                <div className="mt-8 sm:mt-10 flex justify-center">
                    <Image 
                        src='/Footer_Nxtkind_Logo.png' 
                        height={200} 
                        width={200} 
                        className='h-26 sm:h-30 md:h-40 w-auto'  
                        alt='Nxtkind Logo'
                    />
                </div>
                <span className='text-xs text-gray-500 flex justify-center'>© 2025 Nxtkind. All rights reserved.</span>
            </div>
        </footer>
    );
};

export default Footer;