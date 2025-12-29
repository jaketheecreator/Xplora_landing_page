'use client';

import { useEffect } from 'react';

export default function ErrorSuppressor() {
    useEffect(() => {
        // Suppress MetaMask extension errors
        const handleError = (e) => {
            const errorMessage = e.message || e.error?.message || '';
            const errorSource = e.filename || e.source || '';
            
            if (
                errorMessage.includes('MetaMask') ||
                errorMessage.includes('Failed to connect to MetaMask') ||
                errorSource.includes('chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn') ||
                errorSource.includes('inpage.js')
            ) {
                e.preventDefault();
                e.stopPropagation();
                e.stopImmediatePropagation();
                return true;
            }
        };

        const handleUnhandledRejection = (e) => {
            const reason = e.reason || {};
            const reasonMessage = reason.message || reason.toString() || '';
            
            if (reasonMessage.includes('MetaMask') || reasonMessage.includes('Failed to connect')) {
                e.preventDefault();
                e.stopPropagation();
                return true;
            }
        };

        // Catch errors at multiple levels
        window.addEventListener('error', handleError, true);
        window.addEventListener('unhandledrejection', handleUnhandledRejection);
        
        // Also override console.error to filter MetaMask errors
        const originalConsoleError = console.error;
        console.error = (...args) => {
            const errorString = args.join(' ');
            if (errorString.includes('MetaMask') || errorString.includes('Failed to connect to MetaMask')) {
                return; // Suppress MetaMask errors in console
            }
            originalConsoleError.apply(console, args);
        };

        return () => {
            window.removeEventListener('error', handleError, true);
            window.removeEventListener('unhandledrejection', handleUnhandledRejection);
            console.error = originalConsoleError;
        };
    }, []);

    return null;
}

