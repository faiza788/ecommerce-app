import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all orders
export const getAllOrders = async () => {
  try {
    const orders = await prisma.order.findMany();
    return orders;
  } catch (error) {
    throw new Error(`Error fetching orders: ${error.message}`);
  }
};

// Get order by ID
export const getOrderById = async (id) => {
  try {
    const order = await prisma.order.findUnique({
      where: { id: parseInt(id) },
    });
    return order;
  } catch (error) {
    throw new Error(`Error fetching order: ${error.message}`);
  }
};

// Create order
export const createOrder = async (orderData) => {
  try {
    const order = await prisma.order.create({
      data: {
        productId: parseInt(orderData.productId),
        quantity: parseInt(orderData.quantity) || 1,
        totalAmount: parseFloat(orderData.totalAmount),
        status: orderData.status || 'pending',
      },
    });
    return order;
  } catch (error) {
    throw new Error(`Error creating order: ${error.message}`);
  }
};

// Update order
export const updateOrder = async (id, orderData) => {
  try {
    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        totalAmount: parseFloat(orderData.totalAmount),
        status: orderData.status,
      },
    });
    return order;
  } catch (error) {
    throw new Error(`Error updating order: ${error.message}`);
  }
};

// Delete order
export const deleteOrder = async (id) => {
  try {
    const order = await prisma.order.delete({
      where: { id: parseInt(id) },
    });
    return order;
  } catch (error) {
    throw new Error(`Error deleting order: ${error.message}`);
  }
};
