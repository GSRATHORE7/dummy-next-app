import { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';
import { useDebounce } from './useDebounce';

export interface Product {
    id: number;
    title: string | null;
    description: string | null;
    price: number;
    discountPercentage: number;
    rating: number;
    stock: number;
    brand: string | null;
    category: string | null;
    thumbnail: string | null;
    images: string[] | null;
}

interface UseShopReturn {
    products: Product[];
    loading: boolean;
    error: string | null;
    selectedCategory: string;
    searchQuery: string;
    filteredProducts: Product[];
    categories: string[];
    setSelectedCategory: (category: string) => void;
    setSearchQuery: (query: string) => void;
    fetchProducts: () => Promise<void>;
    clearFilters: () => void;
}

export const useShop = (): UseShopReturn => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Debounce search query to improve performance
    const debouncedSearchQuery = useDebounce(searchQuery, 300);

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await axios.get('https://dummyjson.com/products');

            // Validate and sanitize the response data
            if (response.data && Array.isArray(response.data.products)) {
                const sanitizedProducts = response.data.products.map((product: any) => ({
                    id: product.id || 0,
                    title: product.title || null,
                    description: product.description || null,
                    price: product.price || 0,
                    discountPercentage: product.discountPercentage || 0,
                    rating: product.rating || 0,
                    stock: product.stock || 0,
                    brand: product.brand || null,
                    category: product.category || null,
                    thumbnail: product.thumbnail || null,
                    images: Array.isArray(product.images) ? product.images : [],
                }));
                setProducts(sanitizedProducts);
            } else {
                throw new Error('Invalid response format from API');
            }
        } catch (err) {
            setError('Failed to fetch products. Please try again later.');
            console.error('Error fetching products:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    const categories = useMemo(() => {
        const uniqueCategories = Array.from(
            new Set(
                products
                    .map(product => product.category)
                    .filter((category): category is string => category !== null && category !== undefined)
            )
        );
        return ['all', ...uniqueCategories];
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            try {
                const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

                // Safely check if search query matches any product field
                const searchLower = debouncedSearchQuery.toLowerCase();
                const titleMatch = product.title?.toLowerCase().includes(searchLower) || false;
                const descriptionMatch = product.description?.toLowerCase().includes(searchLower) || false;
                const brandMatch = product.brand?.toLowerCase().includes(searchLower) || false;

                const matchesSearch = titleMatch || descriptionMatch || brandMatch;

                return matchesCategory && matchesSearch;
            } catch (error) {
                console.error('Error filtering product:', product, error);
                return false; // Exclude problematic products from results
            }
        });
    }, [products, selectedCategory, debouncedSearchQuery]);

    const clearFilters = useCallback(() => {
        setSearchQuery('');
        setSelectedCategory('all');
    }, []);

    return {
        products,
        loading,
        error,
        selectedCategory,
        searchQuery,
        filteredProducts,
        categories,
        setSelectedCategory,
        setSearchQuery,
        fetchProducts,
        clearFilters,
    };
};
