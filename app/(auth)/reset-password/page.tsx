'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { cn } from '@/lib/utils';

export default function ResetPasswordPage() {
    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        console.log('Password reset:', formData);
        setIsSuccess(true);
        setIsLoading(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const getPasswordStrength = (password: string) => {
        if (password.length === 0) return { strength: 0, color: 'bg-muted', text: '' };

        let score = 0;
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        const strengthMap = [
            { color: 'bg-destructive', text: 'Very Weak' },
            { color: 'bg-destructive/60', text: 'Weak' },
            { color: 'bg-yellow-500', text: 'Fair' },
            { color: 'bg-yellow-400', text: 'Good' },
            { color: 'bg-green-500', text: 'Strong' },
        ];

        return { strength: score, ...strengthMap[score - 1] };
    };

    const passwordStrength = getPasswordStrength(formData.password);
    const passwordsMatch = formData.password === formData.confirmPassword && formData.password.length > 0;
    const isFormValid = formData.password.length >= 8 && passwordsMatch;

    if (isSuccess) {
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
                                Password updated successfully!
                            </h2>

                            <p className="text-muted-foreground mb-6">
                                Your password has been reset. You can now sign in with your new password.
                            </p>

                            <Link href="/auth/login">
                                <Button className="w-full">
                                    Continue to sign in
                                </Button>
                            </Link>
                        </CardContent>
                    </Card>

                    {/* Additional Info */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-muted-foreground">
                            Didn&apos;t reset your password?{' '}
                            <Link href="/help" className="text-primary hover:text-primary/80">
                                Contact support
                            </Link>
                        </p>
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
                    <h1 className="text-2xl font-bold text-foreground">Reset your password</h1>
                    <p className="text-muted-foreground mt-2">
                        Enter your new password below
                    </p>
                </div>

                {/* Reset Password Form */}
                <Card className="shadow-lg">
                    <CardHeader className="text-center">
                        <CardTitle>New Password</CardTitle>
                        <CardDescription>
                            Create a strong password for your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* New Password Field */}
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                                    New Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        id="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full h-11 px-3 py-2 pr-10 border border-input bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                                        placeholder="Enter your new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showPassword ? (
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>

                                {/* Password Strength Indicator */}
                                {formData.password.length > 0 && (
                                    <div className="mt-2">
                                        <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                                            <span>Password strength:</span>
                                            <span className={passwordStrength.strength >= 4 ? 'text-green-600' : 'text-muted-foreground'}>
                                                {passwordStrength.text}
                                            </span>
                                        </div>
                                        <div className="w-full bg-muted rounded-full h-2">
                                            <div
                                                className={`h-2 rounded-full transition-all duration-300 ${passwordStrength.color}`}
                                                style={{ width: `${(passwordStrength.strength / 5) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                )}

                                {/* Password Requirements */}
                                <div className="mt-2 text-xs text-muted-foreground">
                                    <p>Password must contain:</p>
                                    <ul className="mt-1 space-y-1">
                                        <li className={formData.password.length >= 8 ? 'text-green-600' : 'text-muted-foreground'}>
                                            ✓ At least 8 characters
                                        </li>
                                        <li className={/[a-z]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'}>
                                            ✓ One lowercase letter
                                        </li>
                                        <li className={/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'}>
                                            ✓ One uppercase letter
                                        </li>
                                        <li className={/[0-9]/.test(formData.password) ? 'text-green-600' : 'text-muted-foreground'}>
                                            ✓ One number
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Confirm Password Field */}
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
                                    Confirm New Password
                                </label>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        required
                                        className={cn(
                                            "w-full h-11 px-3 py-2 pr-10 border bg-background rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors",
                                            formData.confirmPassword.length > 0 && !passwordsMatch
                                                ? "border-destructive focus:border-destructive"
                                                : "border-input"
                                        )}
                                        placeholder="Confirm your new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {showConfirmPassword ? (
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21" />
                                            </svg>
                                        ) : (
                                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                            </svg>
                                        )}
                                    </button>
                                </div>

                                {/* Password Match Indicator */}
                                {formData.confirmPassword.length > 0 && (
                                    <div className="mt-1 text-xs">
                                        {passwordsMatch ? (
                                            <span className="text-green-600">✓ Passwords match</span>
                                        ) : (
                                            <span className="text-destructive">✗ Passwords do not match</span>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <Button
                                type="submit"
                                className="w-full h-11"
                                disabled={isLoading || !isFormValid}
                            >
                                {isLoading ? (
                                    <div className="flex items-center space-x-2">
                                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>Updating password...</span>
                                    </div>
                                ) : (
                                    'Update Password'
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

                {/* Security Tips */}
                <div className="mt-6 bg-muted/50 rounded-lg p-4">
                    <h3 className="text-sm font-medium text-foreground mb-2">💡 Security Tips</h3>
                    <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Use a unique password that you don&apos;t use elsewhere</li>
                        <li>• Consider using a password manager for better security</li>
                        <li>• Enable two-factor authentication if available</li>
                    </ul>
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
