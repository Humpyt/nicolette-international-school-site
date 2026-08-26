import React, { Suspense, lazy } from 'react';
import { createBrowserRouter, Outlet } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { RouteErrorBoundary } from './components/RouteErrorBoundary';
import { LoadingSpinner } from './components/LoadingSpinner';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { useScrollToTop } from './hooks/useScrollToTop';

// ============================================================================
// LAZY-LOADED COMPONENTS
// Components are loaded on-demand when the route is visited
// ============================================================================

// Home page sections
const Hero = lazy(() => import('./components/Hero').then(m => ({ default: m.Hero })));
const FounderSection = lazy(() => import('./components/FounderSection').then(m => ({ default: m.FounderSection })));
const Features = lazy(() => import('./components/Features').then(m => ({ default: m.Features })));
const CampusGallery = lazy(() => import('./components/CampusGallery').then(m => ({ default: m.CampusGallery })));
const Academics = lazy(() => import('./components/Academics').then(m => ({ default: m.Academics })));
const Logos = lazy(() => import('./components/Logos').then(m => ({ default: m.Logos })));
const NewsEvents = lazy(() => import('./components/NewsEvents').then(m => ({ default: m.NewsEvents })));
const VideoStats = lazy(() => import('./components/VideoStats').then(m => ({ default: m.VideoStats })));
const AlumniSuccess = lazy(() => import('./components/AlumniSuccess').then(m => ({ default: m.AlumniSuccess })));
const AdmissionForm = lazy(() => import('./components/AdmissionForm').then(m => ({ default: m.AdmissionForm })));

// Academic pages
const ProgramsPage = lazy(() => import('./components/ProgramsPage').then(m => ({ default: m.ProgramsPage })));
const ProgramDetailsPage = lazy(() => import('./components/ProgramDetailsPage').then(m => ({ default: m.ProgramDetailsPage })));
const AboutPage = lazy(() => import('./components/AboutPage').then(m => ({ default: m.AboutPage })));

// Content & utility pages
const FAQPage = lazy(() => import('./components/FAQPage').then(m => ({ default: m.FAQPage })));
const ContactPage = lazy(() => import('./components/ContactPage').then(m => ({ default: m.ContactPage })));

// Application page
const ApplyPage = lazy(() => import('./components/ApplyPage').then(m => ({ default: m.ApplyPage })));

// Not Found
const NotFound = lazy(() => import('./components/NotFound').then(m => ({ default: m.NotFound })));

// ============================================================================
// LAYOUT COMPONENTS
// ============================================================================

/**
 * Root Layout - wraps pages with Header/Footer
 */
const RootLayout: React.FC = () => {
    useScrollToTop();
    useScrollAnimation();
    return (
        <ErrorBoundary>
            <div className="w-full min-h-screen bg-white text-gray-800 font-sans selection:bg-educave-800 selection:text-white">
                <Header />
                <main id="main-content">
                    <Suspense fallback={<LoadingSpinner />}>
                        <Outlet />
                    </Suspense>
                </main>
                <Footer />
                <BackToTop />
            </div>
        </ErrorBoundary>
    );
};

/**
 * HomePage Component - combines all sections
 */
const HomePage: React.FC = () => {
    return (
        <>
            <Hero />
            <FounderSection />
            <Features />
            <CampusGallery />
            <Academics />
            <Logos />
            <NewsEvents />
            <VideoStats />
            <AlumniSuccess />
            <AdmissionForm />
        </>
    );
};

// ============================================================================
// ROUTER CONFIGURATION
// ============================================================================

export const router = createBrowserRouter([
    // Main app with header/footer
    {
        element: <RootLayout />,
        errorElement: <RouteErrorBoundary />,
        children: [
            {
                path: '/',
                element: <HomePage />,
                errorElement: <RouteErrorBoundary />,
            },

            // About
            {
                path: '/about',
                element: <AboutPage />,
                errorElement: <RouteErrorBoundary />,
            },
            {
                path: '/team',
                element: <AboutPage />,
                errorElement: <RouteErrorBoundary />,
            },

            // Academics
            {
                path: '/academics',
                element: <ProgramsPage />,
                errorElement: <RouteErrorBoundary />,
            },
            {
                path: '/program/:programId',
                element: <ProgramDetailsPage />,
                errorElement: <RouteErrorBoundary />,
            },

            // Admissions
            {
                path: '/admissions',
                element: <ApplyPage />,
                errorElement: <RouteErrorBoundary />,
            },

            // Utility
            {
                path: '/faq',
                element: <FAQPage />,
                errorElement: <RouteErrorBoundary />,
            },
            {
                path: '/contact',
                element: <ContactPage />,
                errorElement: <RouteErrorBoundary />,
            },

            // 404 catch-all
            {
                path: '*',
                element: <NotFound />,
            },
        ],
    },
]);
