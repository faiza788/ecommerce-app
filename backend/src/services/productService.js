import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all products
export const getAllProducts = async () => {
  try {
    const products = await prisma.product.findMany();
    return products;
  } catch (error) {
    throw new Error(`Error fetching products: ${error.message}`);
  }
};

// Get product by ID
export const getProductById = async (id) => {
  try {
    const product = await prisma.product.findUnique({
      where: { id: parseInt(id) },
    });
    return product;
  } catch (error) {
    throw new Error(`Error fetching product: ${error.message}`);
  }
};

// Create product
export const createProduct = async (productData) => {
  try {
    const product = await prisma.product.create({
      data: {
        name: productData.name,
        price: parseFloat(productData.price),
        stock: parseInt(productData.stock) || 0,
        image: productData.image || null,
        description: productData.description || null,
        category: productData.category || null,
      },
    });
    return product;
  } catch (error) {
    throw new Error(`Error creating product: ${error.message}`);
  }
};

// Update product
export const updateProduct = async (id, productData) => {
  try {
    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data: {
        name: productData.name,
        price: parseFloat(productData.price),
        stock: parseInt(productData.stock),
        image: productData.image,
        description: productData.description,
        category: productData.category,
      },
    });
    return product;
  } catch (error) {
    throw new Error(`Error updating product: ${error.message}`);
  }
};

// Delete product
export const deleteProduct = async (id) => {
  try {
    const product = await prisma.product.delete({
      where: { id: parseInt(id) },
    });
    return product;
  } catch (error) {
    throw new Error(`Error deleting product: ${error.message}`);
  }
};
