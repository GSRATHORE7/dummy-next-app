'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        console.log('Password reset requested for:', email);
        setIsSubmitted(true);
        setIsLoading(false);
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    {/* Logo and Header */}
                    <div className="text-center mb-8">
                        <Link href="/" className="inline-flex items-center space-x-2 mb-4">
                            <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                                <span className="text-white font-bold text-xl">S</span>
                            </div>
                            <span className="text-2xl font-bold text-foreground">StoreFront</span>
                        </Link>
                    </div>

                    {/* Success Message */}
                    <Card className="shadow-lg text-center">
                        <CardContent className="pt-8 pb-8">
                            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                                <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>

                            <h2 className="text-xl font-semibold text-foreground mb-2">
                                Check your email
                            </h2>

                            <p className="text-muted-foreground mb-6">
                                We&apos;ve sent a password reset link to{' '}
                                <span className="font-medium text-foreground">{email}</span>
                            </p>

                            <div className="space-y-3">
                                <Button
                                    onClick={() => setIsSubmitted(false)}
                                    variant="outline"
                                    className="w-full"
                                >
                                    Try another email
                                </Button>

                                <Link href="/auth/login">
                                    <Button variant="secondary" className="w-full">
                                        Back to sign in
                                    </Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Additional Help */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground mb-4">
                            Didn&apos;t receive the email? Check your spam folder or
                        </p>
                        <Button
                            onClick={() => setIsSubmitted(false)}
                            variant="outline"
                            size="sm"
                        >
                            Resend email
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo and Header */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-flex items-center space-x-2 mb-4">
                        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                            <span className="text-white font-bold text-xl">S</span>
                        </div>
                        <span className="text-2xl font-bold text-foreground">StoreFront</span>
                    </Link>
                    <h1 className="text-2xl font-bold text-foreground">Forgot your password?</h1>
                    <p className="text-muted-foreground mt-2">
                        No worries! Enter your email and we&apos;ll send you reset instructions
                    </p>
                </div>

                {/* Forgot Password Form */}
                <Card className="shadow-lg">
                    <CardHeader className="text-center">
                        <CardTitle>Reset Password</CardTitle>
                        <CardDescription>
                            Enter your email address and we&apos;ll send you a link to reset your password
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full h-11 px-3 py-2 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                                    placeholder="Enter your email address"
                                />
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="w-full h-11"
                                disabled={isLoading || !email}
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>Sending...</span>
                                    </div>
                                ) : (
                                    'Send Reset Link'
                                )}
                            </Button>
                        </form>

                        {/* Back to Login */}
                        <div className="text-center mt-6">
                            <p className="text-sm text-muted-foreground">
                                Remember your password?{' '}
                                <Link
                                    href="/auth/login"
                                    className="text-primary hover:text-primary/80 font-medium transition-colors"
                                >
                                    Back to sign in
                                </Link>
                            </p>
                        </div>
                    </CardContent>
                </Card>

                {/* Help Section */}
                <div className="mt-8 text-center">
                    <div className="bg-muted/50 rounded-lg p-4">
                        <h3 className="text-sm font-medium text-foreground mb-2">Need help?</h3>
                        <p className="text-xs text-muted-foreground mb-3">
                            If you&apos;re still having trouble, contact our support team
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                            <Link href="/help">
                                <Button variant="outline" size="sm">
                                    Help Center
                                </Button>
                            </Link>
                            <Link href="/contact">
                                <Button variant="outline" size="sm">
                                    Contact Support
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Footer Links */}
                <div className="text-center mt-8">
                    <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
                        <Link href="/privacy" className="hover:text-foreground transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-foreground transition-colors">
                            Terms of Service
                        </Link>
                        <Link href="/help" className="hover:text-foreground transition-colors">
                            Help Center
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
