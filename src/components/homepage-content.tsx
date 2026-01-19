'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import ProductCard from '@/components/product/product-card';
import SupportChat from '@/components/support/support-chat';
import { 
  ArrowRight, 
  Star, 
  Truck, 
  Shield, 
  RotateCcw,
  Zap,
  TrendingUp,
  Users,
  Award,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Package,
  HeadphonesIcon
} from 'lucide-react';

// Mock data for demonstration
const featuredProducts = [
  {
    id: '1',
    name: 'Wireless Noise-Canceling Headphones',
    slug: 'wireless-headphones',
    price: 299.99,
    comparePrice: 399.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop',
    rating: 4.5,
    reviews: 234,
    inStock: true,
    featured: true,
    sale: true
  },
  {
    id: '2',
    name: 'Smart Watch Pro 2024',
    slug: 'smart-watch-pro',
    price: 449.99,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop',
    rating: 4.8,
    reviews: 189,
    inStock: true,
    featured: true,
    new: true
  },
  {
    id: '3',
    name: '4K Webcam for Streaming',
    slug: '4k-webcam',
    price: 179.99,
    comparePrice: 229.99,
    image: 'https://images.unsplash.com/photo-1596468138842-86e2e31b05b3?w=500&h=500&fit=crop',
    rating: 4.3,
    reviews: 156,
    inStock: true,
    sale: true
  },
  {
    id: '4',
    name: 'Mechanical Gaming Keyboard RGB',
    slug: 'mechanical-keyboard',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop',
    rating: 4.7,
    reviews: 412,
    inStock: true,
    featured: true
  }
];

const categories = [
  {
    name: 'Electronics',
    icon: '💻',
    href: '/category/electronics',
    color: 'from-blue-500 to-cyan-500',
    count: 1250
  },
  {
    name: 'Gaming',
    icon: '🎮',
    href: '/category/gaming',
    color: 'from-purple-500 to-pink-500',
    count: 890
  },
  {
    name: 'Audio',
    icon: '🎧',
    href: '/category/audio',
    color: 'from-green-500 to-emerald-500',
    count: 456
  },
  {
    name: 'Smart Home',
    icon: '🏠',
    href: '/category/smart-home',
    color: 'from-orange-500 to-red-500',
    count: 623
  },
  {
    name: 'Wearables',
    icon: '⌚',
    href: '/category/wearables',
    color: 'from-indigo-500 to-purple-500',
    count: 234
  },
  {
    name: 'Accessories',
    icon: '🎯',
    href: '/category/accessories',
    color: 'from-pink-500 to-rose-500',
    count: 1876
  }
];

interface HomePageContentProps {
  locale: string;
}

const HomePageContent = ({ locale }: HomePageContentProps) => {
  const t = useTranslations('common');

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-200">
                    <Sparkles className="w-3 h-3 mr-1" />
                    New Collection 2026
                  </Badge>
                  <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                    Tech That
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                      {' '}Inspires
                    </span>
                  </h1>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Discover cutting-edge electronics and gadgets that elevate your digital lifestyle. 
                    Premium quality, innovative design, and unmatched performance.
                  </p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-6 text-lg">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
                    View Catalog
                  </Button>
                </div>

                {/* Trust Indicators */}
                <div className="grid grid-cols-3 gap-6 pt-8">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">50K+</div>
                    <div className="text-sm text-gray-600">Happy Customers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">4.8★</div>
                    <div className="text-sm text-gray-600">Average Rating</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">24/7</div>
                    <div className="text-sm text-gray-600">Customer Support</div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-3xl transform rotate-3"></div>
                <div className="relative bg-white rounded-3xl p-8 shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&h=400&fit=crop"
                    alt="Hero Product"
                    className="rounded-2xl w-full h-auto"
                  />
                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-500">Featured Product</div>
                      <div className="font-semibold">Premium Laptop Stand</div>
                    </div>
                    <Badge className="bg-green-100 text-green-800">In Stock</Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Shop by Category
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Explore our wide range of products organized by categories
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  href={`/${locale}${category.href}`}
                  className="group relative"
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-0">
                    <CardContent className="p-6 text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform`}>
                        {category.icon}
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-500">{category.count} products</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                  Featured Products
                </h2>
                <p className="text-xl text-gray-600">
                  Handpicked products that our customers love
                </p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="icon">
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center mt-12">
              <Button variant="outline" size="lg" className="px-8">
                View All Products
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Why Choose TechMart?
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We're committed to providing the best shopping experience
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center p-6 border-0 shadow-sm">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-purple-100 rounded-2xl flex items-center justify-center">
                    <Truck className="h-8 w-8 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Free Shipping</h3>
                  <p className="text-gray-600">On orders over €50</p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 border-0 shadow-sm">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-2xl flex items-center justify-center">
                    <Shield className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Secure Payment</h3>
                  <p className="text-gray-600">100% secure transactions</p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 border-0 shadow-sm">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-2xl flex items-center justify-center">
                    <RotateCcw className="h-8 w-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">Easy Returns</h3>
                  <p className="text-gray-600">30-day return policy</p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 border-0 shadow-sm">
                <CardContent className="pt-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-orange-100 rounded-2xl flex items-center justify-center">
                    <HeadphonesIcon className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
                  <p className="text-gray-600">Dedicated customer service</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Stay in the Loop
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Subscribe to our newsletter for exclusive offers and new product updates
            </p>
            <div className="flex flex-col sm:flex-row max-w-md mx-auto gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8">
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      
      {/* Support Chat */}
      <SupportChat />
    </div>
  );
};

export default HomePageContent;