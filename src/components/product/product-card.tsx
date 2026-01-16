'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, 
  Heart, 
  Star, 
  Eye, 
  Package,
  Zap
} from 'lucide-react';
import { useCartStore } from '@/stores/cart-store';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    comparePrice?: number;
    image: string;
    rating?: number;
    reviews?: number;
    inStock: boolean;
    featured?: boolean;
    sale?: boolean;
    new?: boolean;
  };
  className?: string;
}

const ProductCard = ({ product, className = '' }: ProductCardProps) => {
  const t = useTranslations('product');
  const tCommon = useTranslations('common');
  const { addItem } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
      slug: product.slug
    });
  };

  const discountPercentage = product.comparePrice 
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <Card className={`group hover:shadow-lg transition-all duration-300 overflow-hidden ${className}`}>
      <CardContent className="p-0">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-gray-50">
          <Link href={`/product/${product.slug}`}>
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.sale && discountPercentage > 0 && (
              <Badge className="bg-red-600 hover:bg-red-700 text-xs">
                -{discountPercentage}%
              </Badge>
            )}
            {product.new && (
              <Badge className="bg-green-600 hover:bg-green-700 text-xs">
                {tCommon('new')}
              </Badge>
            )}
            {product.featured && (
              <Badge className="bg-purple-600 hover:bg-purple-700 text-xs">
                {tCommon('featured')}
              </Badge>
            )}
          </div>

          {/* Quick Actions */}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-white/90 hover:bg-white"
              onClick={(e) => {
                e.preventDefault();
                // Add to wishlist logic
              }}
            >
              <Heart className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="h-8 w-8 bg-white/90 hover:bg-white"
              onClick={(e) => {
                e.preventDefault();
                // Quick view logic
              }}
            >
              <Eye className="h-4 w-4" />
            </Button>
          </div>

          {/* Stock Status Overlay */}
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-white text-center">
                <Package className="h-8 w-8 mx-auto mb-2" />
                <span className="text-sm font-medium">{tCommon('out_of_stock')}</span>
              </div>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Product Name */}
          <Link href={`/product/${product.slug}`}>
            <h3 className="font-medium text-sm mb-2 line-clamp-2 hover:text-purple-600 transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center space-x-1 mb-2">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3 w-3 ${
                      i < Math.floor(product.rating!)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              {product.reviews && (
                <span className="text-xs text-gray-500">({product.reviews})</span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center space-x-2 mb-3">
            <span className="font-bold text-lg">€{product.price.toFixed(2)}</span>
            {product.comparePrice && (
              <span className="text-sm text-gray-500 line-through">
                €{product.comparePrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Add to Cart Button */}
          <Button
            className={`w-full ${
              product.inStock
                ? 'bg-purple-600 hover:bg-purple-700'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
            disabled={!product.inStock}
            onClick={handleAddToCart}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {product.inStock ? tCommon('add_to_cart') : tCommon('out_of_stock')}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;