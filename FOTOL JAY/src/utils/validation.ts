import { z } from 'zod';

export const userSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().optional(),
  password: z.string().min(6).optional(),
  role: z.enum(['STANDARD', 'VIP', 'MODERATOR']).optional().default('STANDARD'),
});

export const productSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  price: z.coerce.number().positive(),
  location: z.string().optional(),
  condition: z.enum(['NEW', 'LIKE_NEW', 'VERY_GOOD', 'GOOD', 'FAIR']).optional(),
  city: z.string().optional(),
  negotiablePrice: z.boolean().optional().default(false),
  deliveryType: z.string().optional(), // Temporarily allow any string
  shippingCost: z.coerce.number().positive().optional(),
  contactPhone: z.string().optional(),
  availability: z.string().optional(),
  preferredContact: z.string().optional(), // Temporarily allow any string
  brand: z.string().optional(),
  model: z.string().optional(),
  warranty: z.string().optional(),
  returnAccepted: z.boolean().optional().default(false),
  tags: z.array(z.string()).optional(),
  availableFrom: z.date().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
