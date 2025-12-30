import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with sample products...');

  // Clear existing products
  await prisma.product.deleteMany();

  // Create sample products
  const products = await prisma.product.createMany({
    data: [
      {
        name: 'Wireless Headphones',
        description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life',
        price: 99.99,
        stock: 15,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
        category: 'Electronics'
      },
      {
        name: 'Smart Watch',
        description: 'Feature-rich smartwatch with health tracking, GPS, and heart rate monitor',
        price: 199.99,
        stock: 8,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
        category: 'Wearables'
      },
      {
        name: 'USB-C Cable',
        description: 'Durable 6ft USB-C charging and data transfer cable',
        price: 12.99,
        stock: 50,
        image: 'https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=400&fit=crop',
        category: 'Accessories'
      },
      {
        name: 'Portable Power Bank',
        description: '20000mAh portable charger with fast charging support',
        price: 34.99,
        stock: 25,
        image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=400&fit=crop',
        category: 'Electronics'
      },
      {
        name: 'Bluetooth Speaker',
        description: 'Waterproof portable Bluetooth speaker with 360-degree sound',
        price: 79.99,
        stock: 12,
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=400&fit=crop',
        category: 'Electronics'
      },
      {
        name: 'Phone Stand',
        description: 'Adjustable phone stand compatible with all smartphones and tablets',
        price: 14.99,
        stock: 40,
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
        category: 'Accessories'
      }
    ]
  });

  console.log(`✅ Successfully added ${products.count} products to database!`);
  console.log('Products:');
  
  const allProducts = await prisma.product.findMany();
  allProducts.forEach(product => {
    console.log(`  - ${product.name}: $${product.price}`);
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log('\n✅ Database seeding completed!');
  })
  .catch(async (e) => {
    console.error('❌ Error seeding database:', e);
    await prisma.$disconnect();
    process.exit(1);
  });
