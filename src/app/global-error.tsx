'use client';

import { useEffect } from 'react';
import Image from 'next/image';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error('Global application error:', error);
  }, [error]);

  return (
    <html>
      <body>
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

            {/* Error Content */}
            <div className="mb-8">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Application Error</h1>
              <p className="text-gray-600 mb-8">
                A critical error occurred in the application. Please refresh the page or try again later.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              <button
                onClick={reset}
                className="inline-flex items-center justify-center w-full px-6 py-3 bg-[#7ED957] text-white font-semibold rounded-xl hover:bg-green-600 transition-colors duration-200"
              >
                Try Again
              </button>
              
              <button
                onClick={() => window.location.href = '/'}
                className="inline-flex items-center justify-center w-full px-6 py-3 border-2 border-[#7ED957] text-[#7ED957] font-semibold rounded-xl hover:bg-[#7ED957] hover:text-white transition-colors duration-200"
              >
                Go Home
              </button>
            </div>

            {/* Help Text */}
            <div className="mt-8 text-sm text-gray-500">
              <p>If this problem persists, please contact our support team.</p>
            </div>

            {/* Error Details (only in development) */}
            {process.env.NODE_ENV === 'development' && (
              <details className="mt-8 text-left">
                <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700">
                  Error Details (Development Only)
                </summary>
                <div className="mt-2 p-4 bg-gray-100 rounded-lg text-xs text-gray-600 font-mono break-all">
                  <p><strong>Error:</strong> {error.message}</p>
                  {error.digest && <p><strong>Digest:</strong> {error.digest}</p>}
                  <p><strong>Stack:</strong></p>
                  <pre className="whitespace-pre-wrap">{error.stack}</pre>
                </div>
              </details>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}
