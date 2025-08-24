import Layout from '@/components/layout/Layout';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';

export default function ShopLoading() {
    return (
        <Layout>
            <div className="container mx-auto px-4 py-8">
                {/* Header Skeleton */}
                <div className="text-center mb-12">
                    <div className="h-10 bg-muted rounded-lg w-64 mx-auto mb-4 animate-pulse"></div>
                    <div className="h-6 bg-muted rounded-lg w-96 mx-auto animate-pulse"></div>
                </div>

                {/* Filters Skeleton */}
                <div className="mb-8 space-y-4">
                    <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
                        <div className="h-12 bg-muted rounded-lg w-80 animate-pulse"></div>
                        <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <div key={i} className="h-8 bg-muted rounded-lg w-20 animate-pulse"></div>
                            ))}
                        </div>
                    </div>
                    <div className="h-4 bg-muted rounded-lg w-48 animate-pulse"></div>
                </div>

                {/* Products Grid Skeleton */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Card key={i} className="animate-pulse">
                            <div className="h-48 bg-muted rounded-t-lg"></div>
                            <CardHeader className="pb-2">
                                <div className="space-y-2">
                                    <div className="h-5 bg-muted rounded w-3/4"></div>
                                    <div className="h-4 bg-muted rounded w-1/2"></div>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-0">
                                <div className="space-y-3">
                                    {[1, 2, 3].map((j) => (
                                        <div key={j} className="flex justify-between">
                                            <div className="h-4 bg-muted rounded w-16"></div>
                                            <div className="h-4 bg-muted rounded w-20"></div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-4 pt-4 border-t">
                                    <div className="h-10 bg-muted rounded"></div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </Layout>
    );
}
