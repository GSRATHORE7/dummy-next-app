import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import Card, { CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import Link from 'next/link';

export default function Home() {
    return (
        <Layout>
            {/* Hero Section */}
            {/* This Is Hero Section Comment */}
            <section className="container mx-auto px-4 py-16 text-center">
                <div className="mx-auto max-w-4xl">
                    <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
                        Welcome to{' '}
                        <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                            StoreFront
                        </span>
                    </h1>
                    <p className="mb-8 text-lg text-muted-foreground sm:text-xl">
                        Your trusted destination for quality products and exceptional shopping experiences
                    </p>
                    <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                        <Link href="/shop">
                            <Button size="lg" className="animate-fade-in">
                                Shop Now
                            </Button>
                        </Link>
                        <Button variant="outline" size="lg" className="animate-fade-in">
                            View Categories
                        </Button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-4 py-16">
                <div className="mx-auto max-w-6xl">
                    <h2 className="mb-12 text-center text-3xl font-bold text-foreground sm:text-4xl">
                        Why Choose StoreFront?
                    </h2>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <Card className="animate-slide-up">
                            <CardHeader>
                                <CardTitle>Quality Products</CardTitle>
                                <CardDescription>
                                    Curated selection of premium items
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    We carefully select each product to ensure it meets our high standards for quality, durability, and value. Every item in our store has been tested and approved by our team.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="animate-slide-up">
                            <CardHeader>
                                <CardTitle>Fast Shipping</CardTitle>
                                <CardDescription>
                                    Quick and reliable delivery
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    Get your orders delivered quickly with our efficient shipping network. We offer free shipping on orders over $50 and expedited options for urgent needs.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="animate-slide-up">
                            <CardHeader>
                                <CardTitle>24/7 Support</CardTitle>
                                <CardDescription>
                                    Always here to help you
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <p className="text-sm text-muted-foreground">
                                    Our customer support team is available around the clock to assist you with any questions, concerns, or special requests. We&apos;re committed to your satisfaction.
                                </p>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Demo Section */}
            <section className="container mx-auto px-4 py-16">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="mb-8 text-3xl font-bold text-foreground">Interactive Demo</h2>
                    <div className="grid gap-6 sm:grid-cols-2">
                        <Card>
                            <CardHeader>
                                <CardTitle>Button Variants</CardTitle>
                                <CardDescription>Different button styles and sizes</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex flex-wrap gap-2 justify-center">
                                    <Button size="sm">Small</Button>
                                    <Button size="md">Medium</Button>
                                    <Button size="lg">Large</Button>
                                </div>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    <Button variant="primary">Primary</Button>
                                    <Button variant="secondary">Secondary</Button>
                                    <Button variant="outline">Outline</Button>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Color Palette</CardTitle>
                                <CardDescription>Custom color system</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-5 gap-2">
                                    {['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'].map((shade) => (
                                        <div
                                            key={shade}
                                            className={`h-8 w-full rounded bg-primary-${shade} transition-transform hover:scale-110`}
                                            title={`primary-${shade}`}
                                        />
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </section>

            {/* Newsletter Preview */}
            <section className="bg-muted/30 py-16">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="mb-4 text-3xl font-bold text-foreground">
                        Stay Connected
                    </h2>
                    <p className="mb-8 text-lg text-muted-foreground max-w-2xl mx-auto">
                        Get the latest updates on new products, exclusive offers, and insider tips delivered straight to your inbox.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className="flex-1 h-12 px-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
                        />
                        <Button className="h-12 px-6">
                            Subscribe
                        </Button>
                    </div>
                </div>
            </section>
        </Layout>
    );
}
