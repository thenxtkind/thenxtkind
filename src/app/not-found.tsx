import Link from 'next/link';
import Image from 'next/image';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Logo */}
        <div className="mb-8">
          <Image 
            src="/nxt-logo.png" 
            alt="Nxtkind Logo" 
            width={200} 
            height={200}
            className="mx-auto h-16 w-auto"
          />
        </div>

        {/* 404 Content */}
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-[#7ED957] mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved, deleted, or doesn&apos;t exist.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <Link 
            href="/"
            className="inline-flex items-center justify-center w-full px-6 py-3 bg-[#7ED957] text-white font-semibold rounded-xl hover:bg-green-600 transition-colors duration-200"
          >
            Go Home
          </Link>
          
          <Link 
            href="/list"
            className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-[#7ED957] text-[#7ED957] font-semibold rounded-xl hover:bg-[#7ED957] hover:text-white transition-colors duration-200"
          >
            Browse Products
          </Link>
        </div>

        {/* Help Text */}
        <div className="mt-8 text-sm text-gray-500">
          <p>Need help? <Link href="/faq" className="text-[#7ED957] hover:underline">Visit our FAQ</Link></p>
        </div>
      </div>
    </div>
  );
}
