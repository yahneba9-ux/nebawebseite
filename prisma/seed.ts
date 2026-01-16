import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // Create categories
  const electronics = await prisma.category.create({
    data: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Latest electronic gadgets and devices',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&h=300&fit=crop'
    }
  });

  const gaming = await prisma.category.create({
    data: {
      name: 'Gaming',
      slug: 'gaming',
      description: 'Gaming consoles, accessories, and more',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=500&h=300&fit=crop'
    }
  });

  const audio = await prisma.category.create({
    data: {
      name: 'Audio',
      slug: 'audio',
      description: 'Headphones, speakers, and audio equipment',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=300&fit=crop'
    }
  );

  // Create products
  const products = [
    {
      name: 'Wireless Noise-Canceling Headphones',
      slug: 'wireless-headphones',
      description: 'Premium noise-canceling headphones with exceptional sound quality and comfort.',
      shortDesc: 'Experience pure audio bliss with advanced noise cancellation',
      sku: 'WH-001',
      price: 299.99,
      comparePrice: 399.99,
      quantity: 50,
      images: JSON.stringify(['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop']),
      tags: JSON.stringify(['wireless', 'noise-canceling', 'premium']),
      status: 'ACTIVE',
      featured: true,
      categoryId: audio.id
    },
    {
      name: 'Smart Watch Pro 2024',
      slug: 'smart-watch-pro',
      description: 'Advanced smartwatch with health monitoring, GPS, and smartphone integration.',
      shortDesc: 'Your perfect companion for a connected lifestyle',
      sku: 'SW-002',
      price: 449.99,
      quantity: 30,
      images: JSON.stringify(['https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&h=500&fit=crop']),
      tags: JSON.stringify(['smartwatch', 'fitness', 'gps']),
      status: 'ACTIVE',
      featured: true,
      categoryId: electronics.id
    },
    {
      name: '4K Webcam for Streaming',
      slug: '4k-webcam',
      description: 'Professional 4K webcam perfect for streaming, video calls, and content creation.',
      shortDesc: 'Crystal clear video quality for all your streaming needs',
      sku: 'WC-003',
      price: 179.99,
      comparePrice: 229.99,
      quantity: 25,
      images: JSON.stringify(['https://images.unsplash.com/photo-1596468138842-86e2e31b05b3?w=500&h=500&fit=crop']),
      tags: JSON.stringify(['4k', 'webcam', 'streaming']),
      status: 'ACTIVE',
      categoryId: electronics.id
    },
    {
      name: 'Mechanical Gaming Keyboard RGB',
      slug: 'mechanical-keyboard',
      description: 'High-performance mechanical keyboard with customizable RGB backlighting.',
      shortDesc: 'Precision gaming with mechanical switches and RGB lighting',
      sku: 'KB-004',
      price: 129.99,
      quantity: 75,
      images: JSON.stringify(['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&h=500&fit=crop']),
      tags: JSON.stringify(['mechanical', 'gaming', 'rgb']),
      status: 'ACTIVE',
      featured: true,
      categoryId: gaming.id
    },
    {
      name: 'Wireless Gaming Mouse',
      slug: 'gaming-mouse',
      description: 'Ultra-responsive wireless gaming mouse with precision sensor.',
      shortDesc: 'Dominate the game with wireless freedom and precision',
      sku: 'GM-005',
      price: 89.99,
      quantity: 100,
      images: JSON.stringify(['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=500&fit=crop']),
      tags: JSON.stringify(['wireless', 'gaming', 'mouse']),
      status: 'ACTIVE',
      categoryId: gaming.id
    },
    {
      name: 'Bluetooth Speaker Portable',
      slug: 'bluetooth-speaker',
      description: 'Compact portable Bluetooth speaker with powerful 360° sound.',
      shortDesc: 'Take your music anywhere with powerful portable sound',
      sku: 'BS-006',
      price: 79.99,
      quantity: 60,
      images: JSON.stringify(['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop']),
      tags: JSON.stringify(['bluetooth', 'portable', 'speaker']),
      status: 'ACTIVE',
      categoryId: audio.id
    }
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product
    });
  }

  // Create admin user
  const adminUser = await prisma.user.create({
    data: {
      email: 'admin@techmart.de',
      name: 'Admin User',
      role: 'ADMIN',
      country: 'DE'
    }
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });