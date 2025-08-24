'use client';

import React from 'react';
import { useCheckout } from '@/contexts/CheckoutContext';
import { ShippingAddress } from '@/contexts/CheckoutContext';

export default function ShippingForm() {
    const { state, updateShipping } = useCheckout();
    const { shippingAddress } = state;

    const handleInputChange = (field: keyof ShippingAddress, value: string) => {
        updateShipping({ [field]: value });
    };

    return (
        <div>
            <div className="mb-6">
                <h2 className="text-2xl font-semibold text-foreground mb-2">Shipping Information</h2>
                <p className="text-muted-foreground">
                    Please provide your delivery address and contact information.
                </p>
            </div>

            <div className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-foreground mb-2">
                            First Name *
                        </label>
                        <input
                            type="text"
                            id="firstName"
                            value={shippingAddress.firstName}
                            onChange={(e) => handleInputChange('firstName', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Enter your first name"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-foreground mb-2">
                            Last Name *
                        </label>
                        <input
                            type="text"
                            id="lastName"
                            value={shippingAddress.lastName}
                            onChange={(e) => handleInputChange('lastName', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Enter your last name"
                            required
                        />
                    </div>
                </div>

                {/* Contact Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                            Email Address *
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={shippingAddress.email}
                            onChange={(e) => handleInputChange('email', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                            Phone Number *
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            value={shippingAddress.phone}
                            onChange={(e) => handleInputChange('phone', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Enter your phone number"
                            required
                        />
                    </div>
                </div>

                {/* Address */}
                <div>
                    <label htmlFor="address" className="block text-sm font-medium text-foreground mb-2">
                        Street Address *
                    </label>
                    <input
                        type="text"
                        id="address"
                        value={shippingAddress.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        placeholder="Enter your street address"
                        required
                    />
                </div>

                {/* City, State, ZIP */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="city" className="block text-sm font-medium text-foreground mb-2">
                            City *
                        </label>
                        <input
                            type="text"
                            id="city"
                            value={shippingAddress.city}
                            onChange={(e) => handleInputChange('city', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Enter your city"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="state" className="block text-sm font-medium text-foreground mb-2">
                            State *
                        </label>
                        <input
                            type="text"
                            id="state"
                            value={shippingAddress.state}
                            onChange={(e) => handleInputChange('state', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Enter your state"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="zipCode" className="block text-sm font-medium text-foreground mb-2">
                            ZIP Code *
                        </label>
                        <input
                            type="text"
                            id="zipCode"
                            value={shippingAddress.zipCode}
                            onChange={(e) => handleInputChange('zipCode', e.target.value)}
                            className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                            placeholder="Enter ZIP code"
                            required
                        />
                    </div>
                </div>

                {/* Country */}
                <div>
                    <label htmlFor="country" className="block text-sm font-medium text-foreground mb-2">
                        Country *
                    </label>
                    <select
                        id="country"
                        value={shippingAddress.country}
                        onChange={(e) => handleInputChange('country', e.target.value)}
                        className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                        required
                    >
                        <option value="United States">United States</option>
                        <option value="Canada">Canada</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                        <option value="Australia">Australia</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            {/* Form Validation Notice */}
            <div className="mt-6 p-4 bg-muted/30 rounded-lg">
                <p className="text-sm text-muted-foreground">
                    <span className="font-medium">Note:</span> All fields marked with * are required to proceed to the next step.
                </p>
            </div>
        </div>
    );
}
