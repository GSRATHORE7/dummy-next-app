'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { CartItem } from './CartContext';

// Types
export interface ShippingAddress {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
}

export interface PaymentMethod {
    cardNumber: string;
    cardHolderName: string;
    expiryMonth: string;
    expiryYear: string;
    cvv: string;
}

export interface CheckoutState {
    currentStep: number;
    shippingAddress: ShippingAddress;
    paymentMethod: PaymentMethod;
    orderItems: CartItem[];
    subtotal: number;
    shippingCost: number;
    tax: number;
    total: number;
    isLoading: boolean;
    error: string | null;
    orderId: string | null;
}

type CheckoutAction =
    | { type: 'SET_STEP'; payload: number }
    | { type: 'UPDATE_SHIPPING'; payload: Partial<ShippingAddress> }
    | { type: 'UPDATE_PAYMENT'; payload: Partial<PaymentMethod> }
    | { type: 'SET_ORDER_ITEMS'; payload: CartItem[] }
    | { type: 'CALCULATE_TOTALS' }
    | { type: 'SET_LOADING'; payload: boolean }
    | { type: 'SET_ERROR'; payload: string | null }
    | { type: 'SET_ORDER_ID'; payload: string }
    | { type: 'RESET_CHECKOUT' };

// Initial state
const initialShippingAddress: ShippingAddress = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
};

const initialPaymentMethod: PaymentMethod = {
    cardNumber: '',
    cardHolderName: '',
    expiryMonth: '',
    expiryYear: '',
    cvv: '',
};

const initialState: CheckoutState = {
    currentStep: 1,
    shippingAddress: initialShippingAddress,
    paymentMethod: initialPaymentMethod,
    orderItems: [],
    subtotal: 0,
    shippingCost: 0,
    tax: 0,
    total: 0,
    isLoading: false,
    error: null,
    orderId: null,
};

// Reducer
function checkoutReducer(state: CheckoutState, action: CheckoutAction): CheckoutState {
    switch (action.type) {
        case 'SET_STEP':
            return {
                ...state,
                currentStep: action.payload,
                error: null,
            };

        case 'UPDATE_SHIPPING':
            return {
                ...state,
                shippingAddress: { ...state.shippingAddress, ...action.payload },
            };

        case 'UPDATE_PAYMENT':
            return {
                ...state,
                paymentMethod: { ...state.paymentMethod, ...action.payload },
            };

        case 'SET_ORDER_ITEMS':
            const subtotal = action.payload.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const shippingCost = subtotal > 100 ? 0 : 9.99; // Free shipping over $100
            const tax = subtotal * 0.08; // 8% tax
            const total = subtotal + shippingCost + tax;

            return {
                ...state,
                orderItems: action.payload,
                subtotal,
                shippingCost,
                tax,
                total,
            };

        case 'CALCULATE_TOTALS':
            const newSubtotal = state.orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const newShippingCost = newSubtotal > 100 ? 0 : 9.99;
            const newTax = newSubtotal * 0.08;
            const newTotal = newSubtotal + newShippingCost + newTax;

            return {
                ...state,
                subtotal: newSubtotal,
                shippingCost: newShippingCost,
                tax: newTax,
                total: newTotal,
            };

        case 'SET_LOADING':
            return {
                ...state,
                isLoading: action.payload,
            };

        case 'SET_ERROR':
            return {
                ...state,
                error: action.payload,
            };

        case 'SET_ORDER_ID':
            return {
                ...state,
                orderId: action.payload,
            };

        case 'RESET_CHECKOUT':
            return {
                ...initialState,
                orderItems: state.orderItems, // Keep items for potential retry
            };

        default:
            return state;
    }
}

// Context
interface CheckoutContextType {
    state: CheckoutState;
    setStep: (step: number) => void;
    updateShipping: (address: Partial<ShippingAddress>) => void;
    updatePayment: (payment: Partial<PaymentMethod>) => void;
    setOrderItems: (items: CartItem[]) => void;
    calculateTotals: () => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    setOrderId: (orderId: string) => void;
    resetCheckout: () => void;
    nextStep: () => void;
    previousStep: () => void;
    canProceedToNext: () => boolean;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

// Provider
interface CheckoutProviderProps {
    children: ReactNode;
}

export function CheckoutProvider({ children }: CheckoutProviderProps) {
    const [state, dispatch] = useReducer(checkoutReducer, initialState);

    const setStep = (step: number) => {
        dispatch({ type: 'SET_STEP', payload: step });
    };

    const updateShipping = (address: Partial<ShippingAddress>) => {
        dispatch({ type: 'UPDATE_SHIPPING', payload: address });
    };

    const updatePayment = (payment: Partial<PaymentMethod>) => {
        dispatch({ type: 'UPDATE_PAYMENT', payload: payment });
    };

    const setOrderItems = (items: CartItem[]) => {
        dispatch({ type: 'SET_ORDER_ITEMS', payload: items });
    };

    const calculateTotals = () => {
        dispatch({ type: 'CALCULATE_TOTALS' });
    };

    const setLoading = (loading: boolean) => {
        dispatch({ type: 'SET_LOADING', payload: loading });
    };

    const setError = (error: string | null) => {
        dispatch({ type: 'SET_ERROR', payload: error });
    };

    const setOrderId = (orderId: string) => {
        dispatch({ type: 'SET_ORDER_ID', payload: orderId });
    };

    const resetCheckout = () => {
        dispatch({ type: 'RESET_CHECKOUT' });
    };

    const nextStep = () => {
        if (state.currentStep < 4) {
            dispatch({ type: 'SET_STEP', payload: state.currentStep + 1 });
        }
    };

    const previousStep = () => {
        if (state.currentStep > 1) {
            dispatch({ type: 'SET_STEP', payload: state.currentStep - 1 });
        }
    };

    const canProceedToNext = (): boolean => {
        switch (state.currentStep) {
            case 1: // Shipping
                return Object.values(state.shippingAddress).every(value => value.trim() !== '');
            case 2: // Payment
                return Object.values(state.paymentMethod).every(value => value.trim() !== '');
            case 3: // Review
                return true;
            default:
                return false;
        }
    };

    const value: CheckoutContextType = {
        state,
        setStep,
        updateShipping,
        updatePayment,
        setOrderItems,
        calculateTotals,
        setLoading,
        setError,
        setOrderId,
        resetCheckout,
        nextStep,
        previousStep,
        canProceedToNext,
    };

    return (
        <CheckoutContext.Provider value={value}>
            {children}
        </CheckoutContext.Provider>
    );
}

// Hook
export function useCheckout() {
    const context = useContext(CheckoutContext);
    if (context === undefined) {
        throw new Error('useCheckout must be used within a CheckoutProvider');
    }
    return context;
}
