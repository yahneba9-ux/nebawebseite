'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  Search, 
  ShoppingCart, 
  User, 
  Menu, 
  Globe, 
  Heart, 
  ChevronDown,
  Package,
  HeadphonesIcon,
  Star,
  Truck,
  Shield
} from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';

const Header = () => {
  const t = useTranslations('navigation');
  const locale = useLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { items } = useCartStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cartItemsCount = items.reduce((total, item) => total + item.quantity, 0);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'tr', name: 'Türkçe', flag: '🇹🇷' }
  ];

  const categories = [
    { name: 'Electronics', href: '/category/electronics', icon: '💻' },
    { name: 'Clothing', href: '/category/clothing', icon: '👕' },
    { name: 'Home & Garden', href: '/category/home', icon: '🏠' },
    { name: 'Sports', href: '/category/sports', icon: '⚽' },
    { name: 'Beauty', href: '/category/beauty', icon: '💄' },
    { name: 'Toys & Games', href: '/category/toys', icon: '🎮' }
  ];

  const MobileNav = () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-80">
        <div className="flex flex-col space-y-4 mt-8">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TM</span>
            </div>
            <span className="font-bold text-xl">TechMart</span>
          </Link>
          
          <div className="space-y-2">
            {categories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-xl">{category.icon}</span>
                <span>{category.name}</span>
              </Link>
            ))}
          </div>

          <div className="border-t pt-4 space-y-2">
            <Link href="/deals" className="block px-3 py-2 text-red-600 font-medium">
              {t('deals')}
            </Link>
            <Link href="/support" className="block px-3 py-2">
              {t('help_center')}
            </Link>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <Truck className="h-4 w-4" />
              <span>Free Shipping on Orders Over €50</span>
            </span>
            <span className="hidden sm:flex items-center space-x-1">
              <Shield className="h-4 w-4" />
              <span>Secure Payment</span>
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="hidden sm:flex items-center space-x-1">
              <HeadphonesIcon className="h-4 w-4" />
              <span>24/7 Support</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-300 ${
        isScrolled ? 'shadow-lg' : ''
      }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Mobile Menu */}
            <div className="flex items-center space-x-4">
              <MobileNav />
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold">TM</span>
                </div>
                <span className="font-bold text-xl hidden sm:block">TechMart</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center space-x-1 text-sm font-medium hover:text-purple-600 transition-colors">
                  <span>{t('shop')}</span>
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-80">
                  <div className="grid grid-cols-2 gap-4 p-4">
                    {categories.map((category) => (
                      <DropdownMenuItem key={category.name} asChild>
                        <Link href={category.href} className="flex items-center space-x-3 p-2">
                          <span className="text-xl">{category.icon}</span>
                          <span>{category.name}</span>
                        </Link>
                      </DropdownMenuItem>
                    ))}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/categories" className="font-medium">
                      {t('categories')} →
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Link href="/deals" className="text-sm font-medium text-red-600 hover:text-red-700 transition-colors">
                {t('deals')}
              </Link>
              
              <Link href="/new" className="text-sm font-medium hover:text-purple-600 transition-colors">
                {t('new_arrivals')}
              </Link>
              
              <Link href="/bestsellers" className="text-sm font-medium hover:text-purple-600 transition-colors">
                {t('best_sellers')}
              </Link>
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2">
              {/* Search */}
              <div className="hidden md:flex items-center space-x-2 bg-gray-50 rounded-lg px-3 py-2">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                  placeholder={t('search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="border-0 bg-transparent focus:ring-0 focus:outline-none w-48 lg:w-64"
                />
              </div>

              {/* Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <Globe className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {languages.map((lang) => (
                    <DropdownMenuItem key={lang.code} asChild>
                      <Link href={`/${lang.code}`} className="flex items-center space-x-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Wishlist */}
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Heart className="h-4 w-4" />
              </Button>

              {/* Cart */}
              <Link href="/cart" className="relative">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <ShoppingCart className="h-4 w-4" />
                  {cartItemsCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center text-xs bg-purple-600">
                      {cartItemsCount}
                    </Badge>
                  )}
                </Button>
              </Link>

              {/* User Account */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-9 w-9">
                    <User className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem asChild>
                    <Link href="/account" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{t('my_account')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/orders" className="flex items-center space-x-2">
                      <Package className="h-4 w-4" />
                      <span>{t('orders')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/wishlist" className="flex items-center space-x-2">
                      <Heart className="h-4 w-4" />
                      <span>{t('wishlist')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    {t('login')}
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    {t('register')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;