import { PrismaClient, ProductStatus } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@example.com',
      phone: '0000000000',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });
  console.log('Admin user created:', admin);

  // Create sample user
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      name: 'John Doe',
      email: 'user@example.com',
      phone: '1234567890',
      password: await bcrypt.hash('user123', 10),
      role: 'STANDARD',
    },
  });
  console.log('Sample user created:', user);

  // Create sample products
  const sampleProducts = [
    {
      title: 'iPhone 12 Pro 256GB',
      description: 'Excellent état, débloqué, avec tous les accessoires originaux. Batterie à 95%.',
      category: 'Électronique',
      price: 450000,
      condition: 'VERY_GOOD',
      city: 'Dakar',
      negotiablePrice: true,
      deliveryType: 'SHIPPING_AVAILABLE',
      shippingCost: 5000,
      contactPhone: '77 123 45 67',
      availability: 'Disponible immédiatement',
      preferredContact: 'WHATSAPP',
      brand: 'Apple',
      model: 'iPhone 12 Pro',
      warranty: '6 mois',
      returnAccepted: true,
      tags: ['iphone', 'apple', 'smartphone', '256gb'],
      images: ['https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400'],
      status: 'APPROVED' as ProductStatus,
      views: 25
    },
    {
      title: 'Canapé 3 places en cuir',
      description: 'Canapé confortable en cuir véritable, couleur noire. Dimensions: 220x90x85cm.',
      category: 'Meubles',
      price: 350000,
      condition: 'GOOD',
      city: 'Dakar',
      negotiablePrice: false,
      deliveryType: 'HAND_DELIVERY',
      contactPhone: '76 987 65 43',
      availability: 'Disponible du lundi au samedi',
      preferredContact: 'CALL',
      brand: 'Ikea',
      model: 'Karlstad',
      returnAccepted: false,
      tags: ['canapé', 'cuir', 'meuble', 'salon'],
      images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'],
      status: 'APPROVED' as ProductStatus,
      views: 18
    },
    {
      title: 'Vélo de course Decathlon',
      description: 'Vélo de course adulte, cadre aluminium, freins à disque. Parfait pour le sport.',
      category: 'Sports',
      price: 120000,
      condition: 'LIKE_NEW',
      city: 'Thiès',
      negotiablePrice: true,
      deliveryType: 'PICKUP_ONLY',
      contactPhone: '70 555 44 33',
      availability: 'Week-end uniquement',
      preferredContact: 'MESSAGE',
      brand: 'Decathlon',
      model: 'Tribe CX',
      warranty: '1 an',
      returnAccepted: true,
      tags: ['vélo', 'course', 'sport', 'decathlon'],
      images: ['https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400'],
      status: 'APPROVED' as ProductStatus,
      views: 32
    }
  ];

  for (const productData of sampleProducts) {
    await prisma.product.create({
      data: {
        ...productData,
        userId: user.id,
      },
    });
  }

  console.log('Sample products created');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
