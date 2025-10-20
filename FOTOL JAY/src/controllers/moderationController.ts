import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getPendingProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      where: { status: 'PENDING' },
      include: { user: { select: { name: true, email: true } } }
    });
    res.json({ products });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch pending products' });
  }
};

export const approveProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    await prisma.product.update({
      where: { id },
      data: { status: 'APPROVED' }
    });
    await prisma.notification.create({
      data: {
        userId: product.userId,
        message: 'Votre produit a été approuvé et est maintenant visible',
        type: 'PRODUCT_APPROVED'
      }
    });
    res.json({ message: 'Product approved' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to approve product' });
  }
};

export const rejectProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({ where: { id } });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    await prisma.product.update({
      where: { id },
      data: { status: 'REJECTED' }
    });
    await prisma.notification.create({
      data: {
        userId: product.userId,
        message: 'Votre produit a été rejeté. Veuillez vérifier les conditions et soumettre à nouveau.',
        type: 'PRODUCT_REJECTED'
      }
    });
    res.json({ message: 'Product rejected' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reject product' });
  }
};
