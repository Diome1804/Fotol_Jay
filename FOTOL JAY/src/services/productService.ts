import { prisma } from '../index';
import { productSchema } from '../utils/validation';
import cloudinary from 'cloudinary';

cloudinary.v2.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export class ProductService {
  static async createProduct(data: any, userId: string, files: Express.Multer.File[]) {

    // Filter out empty strings and convert to appropriate types
    const cleanData: any = {};
    for (const [key, value] of Object.entries(data)) {
      if (value !== '' && value !== undefined && value !== null) {
        if (key === 'negotiablePrice' || key === 'returnAccepted') {
          cleanData[key] = value === 'true' || value === true;
        } else if (key === 'price' || key === 'shippingCost') {
          const numValue = parseFloat(value as string);
          if (!isNaN(numValue)) {
            cleanData[key] = numValue;
          }
        } else if (key === 'availableFrom' && value) {
          const dateValue = new Date(value as string);
          if (!isNaN(dateValue.getTime())) {
            cleanData[key] = dateValue;
          }
        } else if (key === 'tags' && value) {
          const tagsArray = (value as string).split(',').map(tag => tag.trim()).filter(tag => tag);
          if (tagsArray.length > 0) {
            cleanData[key] = tagsArray;
          }
        } else {
          // Keep enum values as strings - they'll be validated by Zod
          cleanData[key] = value;
        }
      }
    }


    const validated = productSchema.parse(cleanData);
    // Upload images to Cloudinary
    const imageUrls: string[] = [];
    for (const file of files) {
      const result = await cloudinary.v2.uploader.upload(`data:${file.mimetype};base64,${file.buffer.toString('base64')}`);
      imageUrls.push(result.secure_url);
    }
    const product = await prisma.product.create({
      data: {
        ...validated,
        images: imageUrls,
        userId,
        status: 'PENDING', // For moderation
      },
    });
    // Create notification
    await prisma.notification.create({
      data: {
        userId,
        message: 'Your product has been submitted for moderation',
        type: 'PRODUCT_SUBMITTED',
      },
    });
    return product;
  }

  static async getProducts(filters: any, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    // Build where clause with proper filtering
    const whereClause: any = {
      status: 'APPROVED',
    };

    // Handle category filter
    if (filters.category && filters.category !== 'ALL') {
      whereClause.category = filters.category;
    }

    // Handle search filter - search in title, description, brand, model
    if (filters.search && filters.search.trim()) {
      const searchTerm = filters.search.trim();
      whereClause.OR = [
        { title: { contains: searchTerm, mode: 'insensitive' } },
        { description: { contains: searchTerm, mode: 'insensitive' } },
        { brand: { contains: searchTerm, mode: 'insensitive' } },
        { model: { contains: searchTerm, mode: 'insensitive' } },
        { tags: { has: searchTerm } },
      ];
    }

    // Remove search and category from filters to avoid conflicts
    const { search, category, ...otherFilters } = filters;
    Object.assign(whereClause, otherFilters);

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where: whereClause,
        include: { user: { select: { name: true, email: true } } },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count({
        where: whereClause,
      }),
    ]);

    return {
      products,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  static async getUserProducts(userId: string) {
    return prisma.product.findMany({
      where: { userId },
    });
  }

  static async getProductById(id: string) {
    return prisma.product.findUnique({
      where: { id },
      include: { user: { select: { name: true, email: true } } },
    });
  }

  static async incrementViews(id: string) {
    return prisma.product.update({
      where: { id },
      data: {
        views: {
          increment: 1
        }
      }
    });
  }

  static async updateProduct(id: string, data: any, userId: string) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product || product.userId !== userId) throw new Error('Unauthorized');
    return prisma.product.update({
      where: { id },
      data,
    });
  }

  static async deleteProduct(id: string, userId: string) {
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product || product.userId !== userId) throw new Error('Unauthorized');
    await prisma.product.delete({
      where: { id },
    });
  }
}
