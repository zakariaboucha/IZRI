import BackAxios from './axios.js';

// Get user's cart from database
export const getUserCart = async () => {
  try {
    const response = await BackAxios.get('/api/cart');
    return response.data;
  } catch (error) {
    console.error('Error fetching user cart:', error);
    throw error;
  }
};

// Add item to user's cart in database
export const addToUserCart = async (productId, quantity = 1) => {
  try {
    const response = await BackAxios.post('/api/cart/items', {
      product_id: productId,
      quantity: quantity
    });
    return response.data;
  } catch (error) {
    console.error('Error adding to user cart:', error);
    throw error;
  }
};

// Update item quantity in user's cart
export const updateCartItemQuantity = async (productId, quantity) => {
  try {
    const response = await BackAxios.put(`/api/cart/items/${productId}`, {
      quantity: quantity
    });
    return response.data;
  } catch (error) {
    console.error('Error updating cart item:', error);
    throw error;
  }
};

// Remove item from user's cart
export const removeFromUserCart = async (productId) => {
  try {
    const response = await BackAxios.delete(`/api/cart/items/${productId}`);
    return response.data;
  } catch (error) {
    console.error('Error removing from cart:', error);
    throw error;
  }
};

// Clear user's cart
export const clearUserCart = async () => {
  try {
    const response = await BackAxios.delete('/api/cart');
    return response.data;
  } catch (error) {
    console.error('Error clearing cart:', error);
    throw error;
  }
};

// Merge guest cart (localStorage) with user cart (database)
export const mergeCart = async (guestCart) => {
  try {
    const response = await BackAxios.post('/api/cart/merge', {
      items: guestCart
    });
    return response.data;
  } catch (error) {
    console.error('Error merging cart:', error);
    throw error;
  }
};
