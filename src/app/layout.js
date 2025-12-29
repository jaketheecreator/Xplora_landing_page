import "./globals.css";
import ErrorSuppressor from "@/components/ErrorSuppressor";

export const metadata = {
    title: "XPLORA - Experience Anything, Anywhere",
    description: "Bridge continents with a single tap by directing a live camera anywhere on Earth.",
    openGraph: {
        title: "XPLORA - Experience Anything, Anywhere",
        description: "Bridge continents with a single tap by directing a live camera anywhere on Earth.",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "XPLORA - Experience Anything, Anywhere",
        description: "Bridge continents with a single tap by directing a live camera anywhere on Earth.",
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            // Suppress MetaMask errors before React loads
                            (function() {
                                window.addEventListener('error', function(e) {
                                    if (e.message && (
                                        e.message.includes('MetaMask') ||
                                        e.message.includes('Failed to connect to MetaMask') ||
                                        (e.filename && e.filename.includes('chrome-extension://nkbihfbeogaeaoehlefnkodbefgpgknn'))
                                    )) {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        return true;
                                    }
                                }, true);
                                
                                window.addEventListener('unhandledrejection', function(e) {
                                    if (e.reason && (
                                        (e.reason.message && e.reason.message.includes('MetaMask')) ||
                                        e.reason.toString().includes('MetaMask')
                                    )) {
                                        e.preventDefault();
                                        return true;
                                    }
                                });
                            })();
                        `,
                    }}
                />
            </head>
            <body>
                <ErrorSuppressor />
                {children}
            </body>
        </html>
    );
}
