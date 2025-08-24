import React from 'react';
import { cn } from '@/lib/utils';

interface FooterProps {
    className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
    const currentYear = new Date().getFullYear();

    const footerSections = [
        {
            title: 'Shop',
            links: [
                { name: 'All Products', href: '#' },
                { name: 'New Arrivals', href: '#' },
                { name: 'Best Sellers', href: '#' },
                { name: 'Sale Items', href: '#' },
                { name: 'Gift Cards', href: '#' },
            ],
        },
        {
            title: 'Categories',
            links: [
                { name: 'Electronics', href: '#' },
                { name: 'Clothing', href: '#' },
                { name: 'Home & Garden', href: '#' },
                { name: 'Sports & Outdoors', href: '#' },
                { name: 'Books & Media', href: '#' },
            ],
        },
        {
            title: 'Customer Service',
            links: [
                { name: 'Contact Us', href: '#' },
                { name: 'Help Center', href: '#' },
                { name: 'Returns & Exchanges', href: '#' },
                { name: 'Shipping Info', href: '#' },
                { name: 'Size Guide', href: '#' },
            ],
        },
        {
            title: 'Company',
            links: [
                { name: 'About Us', href: '#' },
                { name: 'Careers', href: '#' },
                { name: 'Press', href: '#' },
                { name: 'Blog', href: '#' },
                { name: 'Sustainability', href: '#' },
            ],
        },
    ];

    const socialLinks = [
        { name: 'Facebook', href: '#', icon: 'facebook' },
        { name: 'Twitter', href: '#', icon: 'twitter' },
        { name: 'Instagram', href: '#', icon: 'instagram' },
        { name: 'YouTube', href: '#', icon: 'youtube' },
        { name: 'LinkedIn', href: '#', icon: 'linkedin' },
    ];

    const getSocialIcon = (icon: string) => {
        const icons = {
            facebook: (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
            ),
            twitter: (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.665 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
            ),
            instagram: (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z" />
                </svg>
            ),
            youtube: (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            ),
            linkedin: (
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            ),
        };
        return icons[icon as keyof typeof icons] || null;
    };

    return (
        <footer className={cn('bg-muted/50 border-t', className)}>
            {/* Newsletter Section */}
            <div className="border-b bg-background">
                <div className="container mx-auto px-4 py-12">
                    <div className="max-w-2xl mx-auto text-center">
                        <h3 className="text-2xl font-bold text-foreground mb-4">
                            Stay Updated with Our Newsletter
                        </h3>
                        <p className="text-muted-foreground mb-6">
                            Get the latest updates on new products, exclusive offers, and insider tips delivered straight to your inbox.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email address"
                                className="flex-1 h-12 px-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                            />
                            <button className="h-12 px-6 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                Subscribe
                            </button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-3">
                            By subscribing, you agree to our Privacy Policy and consent to receive updates from our company.
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center space-x-2 mb-4">
                            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                                <span className="text-white font-bold text-lg">S</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">StoreFront</span>
                        </div>
                        <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                            Your trusted destination for quality products and exceptional shopping experiences. We&apos;re committed to bringing you the best selection with outstanding customer service.
                        </p>

                        {/* Social Links */}
                        <div className="flex space-x-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.href}
                                    className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
                                    aria-label={social.name}
                                >
                                    {getSocialIcon(social.icon)}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Footer Sections */}
                    {footerSections.map((section) => (
                        <div key={section.title}>
                            <h4 className="font-semibold text-foreground mb-4">{section.title}</h4>
                            <ul className="space-y-2">
                                {section.links.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Footer */}
            <div className="border-t bg-muted/30">
                <div className="container mx-auto px-4 py-6">
                    <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                        {/* Copyright */}
                        <div className="text-sm text-muted-foreground">
                            © {currentYear} StoreFront. All rights reserved.
                        </div>

                        {/* Legal Links */}
                        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                            <a href="#" className="hover:text-foreground transition-colors">
                                Privacy Policy
                            </a>
                            <a href="#" className="hover:text-foreground transition-colors">
                                Terms of Service
                            </a>
                            <a href="#" className="hover:text-foreground transition-colors">
                                Cookie Policy
                            </a>
                            <a href="#" className="hover:text-foreground transition-colors">
                                Accessibility
                            </a>
                        </div>

                        {/* Payment Methods */}
                        <div className="flex items-center space-x-2">
                            <span className="text-xs text-muted-foreground">We accept:</span>
                            <div className="flex space-x-1">
                                <div className="h-6 w-10 bg-muted rounded flex items-center justify-center">
                                    <span className="text-xs font-bold text-muted-foreground">VISA</span>
                                </div>
                                <div className="h-6 w-10 bg-muted rounded flex items-center justify-center">
                                    <span className="text-xs font-bold text-muted-foreground">MC</span>
                                </div>
                                <div className="h-6 w-10 bg-muted rounded flex items-center justify-center">
                                    <span className="text-xs font-bold text-muted-foreground">AMEX</span>
                                </div>
                                <div className="h-6 w-10 bg-muted rounded flex items-center justify-center">
                                    <span className="text-xs font-bold text-muted-foreground">PP</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
