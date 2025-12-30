import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Get all users
export const getAllUsers = async () => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, createdAt: true },
    });
    return users;
  } catch (error) {
    throw new Error(`Error fetching users: ${error.message}`);
  }
};

// Get user by ID
export const getUserById = async (id) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: parseInt(id) },
      select: { id: true, email: true, name: true, createdAt: true },
    });
    return user;
  } catch (error) {
    throw new Error(`Error fetching user: ${error.message}`);
  }
};

// Create user
export const createUser = async (userData) => {
  try {
    const user = await prisma.user.create({
      data: {
        name: userData.name,
        email: userData.email,
        password: userData.password, // In production, hash the password
      },
      select: { id: true, email: true, name: true, createdAt: true },
    });
    return user;
  } catch (error) {
    throw new Error(`Error creating user: ${error.message}`);
  }
};

// Update user
export const updateUser = async (id, userData) => {
  try {
    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: {
        name: userData.name,
        email: userData.email,
      },
      select: { id: true, email: true, name: true, createdAt: true },
    });
    return user;
  } catch (error) {
    throw new Error(`Error updating user: ${error.message}`);
  }
};

// Delete user
export const deleteUser = async (id) => {
  try {
    const user = await prisma.user.delete({
      where: { id: parseInt(id) },
    });
    return user;
  } catch (error) {
    throw new Error(`Error deleting user: ${error.message}`);
  }
};
