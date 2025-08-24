'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { usePersistentCart } from '@/hooks/usePersistentCart';
import { useAuth } from '@/contexts/AuthContext';
import CartDropdown from '@/components/ui/CartDropdown';

interface NavbarProps {
    className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ className }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const { state, toggleCart, closeCart } = usePersistentCart();
    const { state: authState, logout } = useAuth();
    const router = useRouter();
    const userMenuRef = useRef<HTMLDivElement>(null);

    // Close user menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setIsUserMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsMobileMenuOpen(false);
        setIsSearchOpen(false);
        setIsUserMenuOpen(false);
    }, [router]);

    const navigationItems = [
        { name: 'Home', href: '/', current: true },
        { name: 'Shop', href: '/shop', current: false },
        ...(authState.isAuthenticated ? [{ name: 'Dashboard', href: '/dashboard', current: false }] : []),
        { name: 'Categories', href: '#', current: false },
        { name: 'Deals', href: '#', current: false },
        { name: 'About', href: '#', current: false },
        { name: 'Contact', href: '#', current: false },
    ];

    const categories = [
        'Electronics', 'Clothing', 'Home & Garden', 'Sports', 'Books', 'Beauty'
    ];

    const handleLogout = () => {
        logout();
        setIsUserMenuOpen(false);
        router.push('/');
    };

    const handleProfileClick = () => {
        setIsUserMenuOpen(false);
        router.push('/dashboard');
    };

    return (
        <nav className={cn(
            'sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60',
            className
        )}>
            {/* Top bar for announcements */}
            <div className="bg-primary text-primary-foreground">
                <div className="container mx-auto px-4 py-2 text-center text-sm">
                    <p className="animate-pulse">
                        🎉 Free shipping on orders over $50! Limited time offer
                    </p>
                </div>
            </div>

            {/* Main navbar */}
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">S</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">StoreFront</span>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex lg:items-center lg:space-x-8">
                        {navigationItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className={cn(
                                    'text-sm font-medium transition-colors hover:text-primary',
                                    item.current ? 'text-primary' : 'text-muted-foreground'
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>

                    {/* Search Bar */}
                    <div className="hidden md:flex flex-1 max-w-md mx-8">
                        <div className="relative w-full">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full h-10 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                            />
                            <svg
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                    </div>

                    {/* Right side actions */}
                    <div className="flex items-center space-x-4">
                        {/* Search button for mobile */}
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Search"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>

                        {/* Wishlist */}
                        <button className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                                3
                            </span>
                        </button>

                        {/* Cart */}
                        <div className="relative">
                            <button
                                onClick={toggleCart}
                                className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                </svg>
                                {state.totalItems > 0 && (
                                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-xs text-primary-foreground flex items-center justify-center">
                                        {state.totalItems}
                                    </span>
                                )}
                            </button>
                            <CartDropdown
                                isOpen={state.isOpen}
                                onClose={closeCart}
                            />
                        </div>

                        {/* User menu */}
                        <div className="flex items-center space-x-2">
                            {authState.isLoading ? (
                                // Loading state
                                <div className="flex items-center space-x-2">
                                    <div className="h-8 w-8 rounded-full bg-muted animate-pulse"></div>
                                    <div className="hidden sm:block">
                                        <div className="h-4 w-20 bg-muted rounded animate-pulse"></div>
                                    </div>
                                </div>
                            ) : !authState.isAuthenticated ? (
                                // Unauthenticated state
                                <>
                                    <Link
                                        href="/login"
                                        className="hidden sm:block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href="/signup"
                                        className="hidden sm:block h-8 px-3 py-1 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors"
                                    >
                                        Sign Up
                                    </Link>
                                </>
                            ) : (
                                // Authenticated state with dropdown
                                <div className="relative" ref={userMenuRef}>
                                    <button
                                        onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                        className="flex items-center space-x-2 p-1 rounded-full hover:bg-muted transition-colors"
                                        aria-label="User menu"
                                    >
                                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white text-sm font-medium">
                                            {authState.user?.firstName?.[0] || authState.user?.username?.[0] || 'U'}
                                        </div>
                                        <span className="hidden sm:block text-sm text-muted-foreground">
                                            {authState.user?.firstName || authState.user?.username}
                                        </span>
                                        <svg
                                            className={cn(
                                                "h-4 w-4 text-muted-foreground transition-transform",
                                                isUserMenuOpen ? "rotate-180" : ""
                                            )}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {/* User dropdown menu */}
                                    {isUserMenuOpen && (
                                        <div className="absolute right-0 mt-2 w-56 bg-background border border-input rounded-lg shadow-lg py-2 z-50">
                                            {/* User info */}
                                            <div className="px-4 py-3 border-b border-input">
                                                <p className="text-sm font-medium text-foreground">
                                                    {authState.user?.firstName} {authState.user?.lastName}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {authState.user?.email}
                                                </p>
                                            </div>

                                            {/* Menu items */}
                                            <div className="py-1">
                                                <button
                                                    onClick={handleProfileClick}
                                                    className="w-full text-left px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                >
                                                    <div className="flex items-center space-x-2">
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                        </svg>
                                                        <span>Profile</span>
                                                    </div>
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setIsUserMenuOpen(false);
                                                        router.push('/dashboard');
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                >
                                                    <div className="flex items-center space-x-2">
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                                        </svg>
                                                        <span>Dashboard</span>
                                                    </div>
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setIsUserMenuOpen(false);
                                                        router.push('/shop');
                                                    }}
                                                    className="w-full text-left px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                >
                                                    <div className="flex items-center space-x-2">
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                                        </svg>
                                                        <span>Shop</span>
                                                    </div>
                                                </button>
                                            </div>

                                            {/* Logout */}
                                            <div className="border-t border-input pt-1">
                                                <button
                                                    onClick={handleLogout}
                                                    className="w-full text-left px-4 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
                                                >
                                                    <div className="flex items-center space-x-2">
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                                        </svg>
                                                        <span>Sign out</span>
                                                    </div>
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Mobile menu button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
                            aria-label="Toggle mobile menu"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                {isMobileMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile search bar */}
                {isSearchOpen && (
                    <div className="md:hidden py-4 border-t">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="w-full h-10 pl-10 pr-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                            />
                            <svg
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                />
                            </svg>
                        </div>
                    </div>
                )}

                {/* Mobile menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden border-t bg-background">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navigationItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={cn(
                                        'block px-3 py-2 rounded-md text-base font-medium transition-colors',
                                        item.current
                                            ? 'bg-primary text-primary-foreground'
                                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                    )}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </div>

                        {/* Mobile categories */}
                        <div className="px-4 py-4 border-t">
                            <h3 className="text-sm font-medium text-muted-foreground mb-3">Categories</h3>
                            <div className="grid grid-cols-2 gap-2">
                                {categories.map((category) => (
                                    <a
                                        key={category}
                                        href="#"
                                        className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        {category}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Mobile auth section */}
                        <div className="px-4 py-4 border-t">
                            {authState.isLoading ? (
                                <div className="space-y-2">
                                    <div className="h-10 bg-muted rounded-md animate-pulse"></div>
                                    <div className="h-10 bg-muted rounded-md animate-pulse"></div>
                                </div>
                            ) : !authState.isAuthenticated ? (
                                <div className="space-y-2">
                                    <Link
                                        href="/login"
                                        className="block w-full text-center py-2 px-4 rounded-md border border-input bg-background text-sm font-medium text-foreground hover:bg-muted transition-colors"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        href="/signup"
                                        className="block w-full text-center py-2 px-4 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {/* User info */}
                                    <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-md">
                                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white text-sm font-medium">
                                            {authState.user?.firstName?.[0] || authState.user?.username?.[0] || 'U'}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium text-foreground">
                                                {authState.user?.firstName} {authState.user?.lastName}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {authState.user?.email}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Quick actions */}
                                    <div className="space-y-2">
                                        <button
                                            onClick={() => {
                                                setIsMobileMenuOpen(false);
                                                router.push('/dashboard');
                                            }}
                                            className="w-full text-left py-2 px-3 rounded-md text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                                        >
                                            Dashboard
                                        </button>
                                        <button
                                            onClick={() => {
                                                setIsMobileMenuOpen(false);
                                                router.push('/shop');
                                            }}
                                            className="w-full text-left py-2 px-3 rounded-md text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                                        >
                                            Shop
                                        </button>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full text-left py-2 px-3 rounded-md text-sm text-destructive hover:bg-destructive/10 transition-colors"
                                        >
                                            Sign out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
