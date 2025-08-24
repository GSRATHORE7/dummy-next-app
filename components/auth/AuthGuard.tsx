'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface AuthGuardProps {
    children: React.ReactNode;
    fallback?: React.ReactNode;
}

export default function AuthGuard({ children, fallback }: AuthGuardProps) {
    const { state } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!state.isLoading && !state.isAuthenticated) {
            router.push('/auth/login');
        }
    }, [state.isAuthenticated, state.isLoading, router]);

    // Show loading while checking authentication
    if (state.isLoading) {
        return (
            fallback || (
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                        <p className="text-lg text-muted-foreground">Loading...</p>
                    </div>
                </div>
            )
        );
    }

    // Show children only if authenticated
    if (state.isAuthenticated) {
        return <>{children}</>;
    }

    // Return null while redirecting
    return null;
}
