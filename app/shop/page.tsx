'use client';

import Layout from '@/components/layout/Layout';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import ProductImage from '@/components/ui/ProductImage';
import { useShop } from '@/hooks/useShop';
import { usePersistentCart } from '@/hooks/usePersistentCart';
import { formatPrice } from '@/lib/formatters';

export default function ShopPage() {
    const {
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
    } = useShop();
    const { addItem } = usePersistentCart();

    if (loading) {
        return (
            <Layout>
                <div className="container mx-auto px-4 py-16">
                    <div className="flex items-center justify-center min-h-[400px]">
                        <div className="text-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                            <p className="text-lg text-muted-foreground">Loading products...</p>
                        </div>
                    </div>
                </div>
            </Layout>
        );
    }

    if (error) {
        return (
            <Layout>
                <div className="container mx-auto px-4 py-16">
                    <div className="text-center">
                        <p className="text-lg text-red-600 mb-4">{error}</p>
                        <Button onClick={fetchProducts} variant="outline">
                            Try Again
                        </Button>
                    </div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="container mx-auto px-4 py-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-foreground mb-4">Our Products</h1>
                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                        Discover our curated collection of quality products from trusted brands
                    </p>
                </div>

                {/* Filters and Search */}
                <div className="mb-8 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                        {/* Search */}
                        <div className="relative flex-1 max-w-md">
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value || '')}
                                className="w-full h-12 px-4 pr-10 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                            />
                            <svg
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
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

                        {/* Category Filter */}
                        <div className="flex gap-2 flex-wrap">
                            {categories.map((category) => (
                                <Button
                                    key={category}
                                    variant={selectedCategory === category ? 'primary' : 'outline'}
                                    size="sm"
                                    onClick={() => setSelectedCategory(category)}
                                    className="capitalize"
                                >
                                    {category}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Results Count */}
                    <p className="text-sm text-muted-foreground">
                        Showing {filteredProducts.length} of {products.length} products
                        {searchQuery && searchQuery !== '' && (
                            <span className="ml-2 text-primary">
                                • Searching for &quot;{searchQuery}&quot;
                            </span>
                        )}
                    </p>
                </div>

                {/* Products Grid */}
                {filteredProducts.length === 0 ? (
                    <div className="text-center py-16">
                        <p className="text-lg text-muted-foreground mb-4">No products found matching your criteria</p>
                        <Button onClick={clearFilters} variant="outline">
                            Clear Filters
                        </Button>
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.map((product) => (
                            <Card key={product.id} className="group hover:shadow-lg transition-all duration-300">
                                <div className="relative overflow-hidden rounded-t-lg">
                                    <ProductImage
                                        src={product.thumbnail}
                                        alt={product.title || 'Product'}
                                    />
                                    {product.discountPercentage > 0 && (
                                        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-semibold">
                                            -{Math.round(product.discountPercentage)}%
                                        </div>
                                    )}
                                </div>

                                <CardHeader className="pb-2">
                                    <div className="flex items-start justify-between">
                                        <CardTitle className="text-lg line-clamp-2">{product.title || 'Untitled Product'}</CardTitle>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-primary">
                                                {formatPrice(product.price)}
                                            </p>
                                            {product.discountPercentage > 0 && (
                                                <p className="text-sm text-muted-foreground line-through">
                                                    {formatPrice(product.price * (1 + product.discountPercentage / 100))}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <CardDescription className="line-clamp-2">
                                        {product.description || 'No description available'}
                                    </CardDescription>
                                </CardHeader>

                                <CardContent className="pt-0">
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-muted-foreground">Brand:</span>
                                            <span className="font-medium">{product.brand || 'Unknown Brand'}</span>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-muted-foreground">Category:</span>
                                            <span className="font-medium">{product.category || 'Uncategorized'}</span>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-muted-foreground">Rating:</span>
                                            <div className="flex items-center gap-1">
                                                <span className="font-medium">{product.rating || 0}</span>
                                                <svg className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                </svg>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-muted-foreground">Stock:</span>
                                            <span className={`font-medium ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-4 pt-4 border-t">
                                        <Button
                                            className="w-full"
                                            disabled={product.stock === 0}
                                            onClick={() => addItem({
                                                id: product.id,
                                                title: product.title || 'Untitled Product',
                                                price: product.price,
                                                thumbnail: product.thumbnail || '',
                                                brand: product.brand || undefined,
                                                category: product.category || undefined
                                            })}
                                        >
                                            {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </Layout>
    );
}
