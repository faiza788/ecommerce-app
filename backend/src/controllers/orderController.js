import * as orderService from '../services/orderService.js';

// Get all orders
export const getAllOrders = async (req, res) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json({ success: true, data: orders });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Get order by ID
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await orderService.getOrderById(id);
    if (!order) {
      return res.status(404).json({ success: false, error: 'Order not found' });
    }
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create order
export const createOrder = async (req, res) => {
  try {
    const { productId, quantity, totalAmount } = req.body;
    if (!productId || !totalAmount) {
      return res.status(400).json({ success: false, error: 'ProductId and totalAmount are required' });
    }
    const order = await orderService.createOrder({ productId, quantity: quantity || 1, totalAmount });
    res.status(201).json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Update order
export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { totalAmount, status } = req.body;
    const order = await orderService.updateOrder(id, { totalAmount, status });
    res.json({ success: true, data: order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Delete order
export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await orderService.deleteOrder(id);
    res.json({ success: true, message: 'Order deleted', data: order });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
