'use client';

import { useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ShopError({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error('Shop page error:', error);
    }, [error]);

    return (
        <Layout>
            <div className="container mx-auto px-4 py-16">
                <div className="text-center max-w-2xl mx-auto">
                    <div className="mb-8">
                        <svg
                            className="mx-auto h-24 w-24 text-red-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
                            />
                        </svg>
                    </div>

                    <h1 className="text-3xl font-bold text-foreground mb-4">
                        Something went wrong!
                    </h1>

                    <p className="text-lg text-muted-foreground mb-8">
                        We encountered an error while loading the shop. This might be due to a network issue or the service being temporarily unavailable.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button onClick={reset} size="lg">
                            Try Again
                        </Button>
                        <Button variant="outline" size="lg" onClick={() => window.location.href = '/'}>
                            Go Home
                        </Button>
                    </div>

                    {process.env.NODE_ENV === 'development' && (
                        <details className="mt-8 text-left">
                            <summary className="cursor-pointer text-sm text-muted-foreground hover:text-foreground">
                                Error Details (Development)
                            </summary>
                            <pre className="mt-2 p-4 bg-muted rounded-lg text-xs overflow-auto">
                                {error.message}
                                {error.stack && `\n\n${error.stack}`}
                            </pre>
                        </details>
                    )}
                </div>
            </div>
        </Layout>
    );
}
