import React from 'react';
import { useRouteError, isRouteErrorResponse, Link, useNavigate } from 'react-router-dom';

/**
 * Route Error Boundary Component
 * 
 * Catches errors at the route level, preventing one broken page
 * from crashing the entire application. Uses React Router's
 * error handling capabilities.
 */
export const RouteErrorBoundary: React.FC = () => {
    const error = useRouteError();
    const navigate = useNavigate();

    let errorMessage: string;
    let errorTitle: string;
    let statusCode: number | null = null;

    if (isRouteErrorResponse(error)) {
        // Handle React Router error responses (404, etc.)
        statusCode = error.status;
        errorTitle = error.status === 404 ? 'Page Not Found' : 'Something Went Wrong';
        errorMessage = error.status === 404
            ? "The page you're looking for doesn't exist or has been moved."
            : error.statusText || 'An unexpected error occurred.';
    } else if (error instanceof Error) {
        // Handle JavaScript errors
        errorTitle = 'Oops! Something Went Wrong';
        errorMessage = process.env.NODE_ENV === 'development'
            ? error.message
            : 'An unexpected error occurred. Please try again later.';
    } else {
        // Handle unknown errors
        errorTitle = 'Unexpected Error';
        errorMessage = 'An unknown error occurred.';
    }

    const handleGoBack = () => {
        navigate(-1);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-educave-50 px-4">
            <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
                {/* Error Icon */}
                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-educave-100 flex items-center justify-center">
                    <svg
                        className="w-10 h-10 text-educave-700"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                        />
                    </svg>
                </div>

                {/* Status Code Badge */}
                {statusCode && (
                    <div className="inline-block px-4 py-2 bg-educave-100 text-educave-800 rounded-full text-sm font-bold mb-4">
                        Error {statusCode}
                    </div>
                )}

                {/* Error Message */}
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-educave-900 mb-4">
                    {errorTitle}
                </h1>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {errorMessage}
                </p>

                {/* Error Details (Development Only) */}
                {process.env.NODE_ENV === 'development' && error instanceof Error && error.stack && (
                    <details className="mb-8 text-left">
                        <summary className="cursor-pointer text-sm font-bold text-gray-700 hover:text-educave-800 mb-3">
                            Error Details (Development Mode)
                        </summary>
                        <div className="bg-gray-100 rounded-lg p-4 overflow-auto max-h-64">
                            <pre className="text-xs text-gray-600 whitespace-pre-wrap">
                                {error.stack}
                            </pre>
                        </div>
                    </details>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={handleGoBack}
                        className="px-8 py-3 bg-educave-800 text-white font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-educave-900 transition-colors shadow-lg hover:shadow-xl"
                    >
                        Go Back
                    </button>
                    <Link
                        to="/"
                        className="px-8 py-3 border-2 border-educave-800 text-educave-800 font-bold text-sm uppercase tracking-wider rounded-lg hover:bg-educave-800 hover:text-white transition-colors"
                    >
                        Go to Homepage
                    </Link>
                </div>

                {/* Support Info */}
                <div className="mt-8 pt-8 border-t border-gray-200">
                    <p className="text-sm text-gray-500">
                        Need help? Contact us via{' '}
                        <a
                            href="https://themeforest.net/user/your-profile"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-educave-800 font-semibold hover:underline"
                        >
                            our ThemeForest profile
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
};
