import React, { createContext, useState, useEffect } from 'react';
import { getUserCart, addToUserCart, updateCartItemQuantity, removeFromUserCart, clearUserCart, mergeCart } from '../api/cart.js';
import { useAuth } from './userContext.jsx';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user } = useAuth()
  const [cartItems, setCartItems] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status and load appropriate cart
  useEffect(() => {
    const initializeCart = async () => {
      try {
        const userIsAuthenticated = !!user;

        if (userIsAuthenticated) {
          // User is logged in, load cart from database
          const userCart = await getUserCart();
          setCartItems(userCart.items || []);
        } else {
          // Guest user, load cart from localStorage
          const savedCart = localStorage.getItem('cart');
          if (savedCart) {
            const parsedCart = JSON.parse(savedCart);
            setCartItems(parsedCart);
          }
        }
      } catch (error) {
        console.error('Error initializing cart:', error);
        // Fallback to localStorage
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          setCartItems(parsedCart);
        }
      } finally {
        setIsLoading(false);
      }
    };

    initializeCart();
  }, [user]);

  // Save cart to appropriate storage whenever it changes
  useEffect(() => {
    if (isLoading) return;

    const count = cartItems.reduce((total, item) => total + item.quantity, 0);
    const total = cartItems.reduce((total, item) => {
      const basePrice = parseFloat(item.discountPrice || item.price) || 0;
      const extraPrice = parseFloat(item.lens_extra_price) || 0;
      return total + ((basePrice + extraPrice) * item.quantity);
    }, 0);

    setCartCount(count);
    setCartTotal(total);

    // Save to appropriate storage
    if (user) {
      // For authenticated users, cart is saved via API calls
      // No localStorage saving needed
      return;
    } else {
      // For guests, save to localStorage
      localStorage.setItem('cart', JSON.stringify(cartItems));
    }
  }, [cartItems, user, isLoading]);

  // Merge guest cart with user cart on login
  const mergeGuestCartWithUserCart = async (guestCartItems) => {
    if (!guestCartItems || guestCartItems.length === 0) return;

    try {
      const result = await mergeCart(guestCartItems);
      setCartItems(result.items || []);
      // Clear localStorage after successful merge
      localStorage.removeItem('cart');
    } catch (error) {
      console.error('Error merging cart:', error);
      // Fallback: just set the guest cart items as user cart
      setCartItems(guestCartItems);
    }
  };

  // Call this when user logs in
  const handleUserLogin = async () => {
    console.log('!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!')
    const guestCart = JSON.parse(localStorage.getItem('cart') || '[]');
    await mergeGuestCartWithUserCart(guestCart);
  };

  // Call this when user logs out
  const handleUserLogout = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  // Add item to cart
  const addToCart = async (product, quantity = 1, options = {}) => {
    if (user) {
      try {
        // User is authenticated, add to database
        await addToUserCart(product.id, quantity, options);
        // Refresh cart from database
        const userCart = await getUserCart();
        setCartItems(userCart.items || []);
      } catch (error) {
        console.error('Error adding to cart:', error);
        // Fallback to local state
        addToCartLocal(product, quantity, options);
      }
    } else {
      // Guest user, add to localStorage
      addToCartLocal(product, quantity, options);
    }
  };

  // Local cart addition
  const addToCartLocal = (product, quantity, options = {}) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => 
        item.id === product.id && 
        item.color === options.color && 
        item.size === options.size && 
        item.lens_type === options.lens_type
      );
      
      if (existingItem) {
        // Item already exists with same options, update quantity
        return prevItems.map(item =>
          (item.id === product.id && 
           item.color === options.color && 
           item.size === options.size && 
           item.lens_type === options.lens_type)
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item with options
        return [...prevItems, { 
          ...product, 
          quantity,
          color: options.color,
          size: options.size,
          lens_type: options.lens_type,
          lens_extra_price: options.lens_extra_price || 0
        }];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = async (item) => {
    if (user) {
      try {
        // User is authenticated, remove from database using cart_item_id
        // Fallback to item.id if cart_item_id is not yet available
        const idToDelete = item.cart_item_id || item.id;
        await removeFromUserCart(idToDelete);
        // Refresh cart from database to stay in sync
        const userCart = await getUserCart();
        setCartItems(userCart.items || []);
      } catch (error) {
        console.error('Error removing from cart:', error);
        // Fallback to local state
        removeFromCartLocal(item);
      }
    } else {
      // Guest user, remove from localStorage
      removeFromCartLocal(item);
    }
  };

  // Local cart removal
  const removeFromCartLocal = (itemToRemove) => {
    setCartItems(prevItems => prevItems.filter(item => {
      // If we have cart_item_ids, use them
      if (item.cart_item_id && itemToRemove.cart_item_id) {
        return item.cart_item_id !== itemToRemove.cart_item_id;
      }
      
      // Otherwise use product ID and options
      return !(
        item.id === itemToRemove.id &&
        item.color === itemToRemove.color &&
        item.size === itemToRemove.size &&
        item.lens_type === itemToRemove.lens_type
      );
    }));
  };

  // Update item quantity
  const updateQuantity = async (item, quantity) => {
    if (quantity < 1) return;
    
    if (user) {
      try {
        // User is authenticated, update in database using cart_item_id
        // Fallback to item.id if cart_item_id is not yet available
        const idToUpdate = item.cart_item_id || item.id;
        await updateCartItemQuantity(idToUpdate, quantity);
        // Refresh cart from database
        const userCart = await getUserCart();
        setCartItems(userCart.items || []);
      } catch (error) {
        console.error('Error updating cart quantity:', error);
        // Fallback to local state
        updateQuantityLocal(item, quantity);
      }
    } else {
      // Guest user, update in localStorage
      updateQuantityLocal(item, quantity);
    }
  };

  // Local quantity update
  const updateQuantityLocal = (itemToUpdate, quantity) => {
    setCartItems(prevItems =>
      prevItems.map(item => {
        // If we have cart_item_ids, use them
        if (item.cart_item_id && itemToUpdate.cart_item_id) {
          return item.cart_item_id === itemToUpdate.cart_item_id
            ? { ...item, quantity }
            : item;
        }

        // Otherwise use product ID and options
        const isMatch = (
          item.id === itemToUpdate.id &&
          item.color === itemToUpdate.color &&
          item.size === itemToUpdate.size &&
          item.lens_type === itemToUpdate.lens_type
        );

        return isMatch ? { ...item, quantity } : item;
      })
    );
  };

  // Clear cart
  const clearCart = async () => {
    if (user) {
      try {
        // User is authenticated, clear from database
        await clearUserCart();
        setCartItems([]);
      } catch (error) {
        console.error('Error clearing cart:', error);
        // Fallback to local state
        setCartItems([]);
      }
    } else {
      // Guest user, clear from localStorage
      setCartItems([]);
    }
  };

  // Check if item is in cart
  const isInCart = (productId) => {
    return cartItems.some(item => item.id === productId);
  };

  // Get item quantity
  const getItemQuantity = (productId) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  const value = {
    cartItems,
    cartCount,
    cartTotal,
    isLoading,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
    handleUserLogin,
    handleUserLogout
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export default CartContext;
