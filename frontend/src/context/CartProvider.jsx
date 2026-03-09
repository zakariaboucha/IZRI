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
      const price = item.discountPrice || item.price;
      return total + (price * item.quantity);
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
  const addToCart = async (product, quantity = 1) => {
    if (user) {
      try {
        // User is authenticated, add to database
        await addToUserCart(product.id, quantity);
        // Refresh cart from database
        const userCart = await getUserCart();
        setCartItems(userCart.items || []);
      } catch (error) {
        console.error('Error adding to cart:', error);
        // Fallback to local state
        addToCartLocal(product, quantity);
      }
    } else {
      // Guest user, add to localStorage
      addToCartLocal(product, quantity);
    }
  };

  // Local cart addition
  const addToCartLocal = (product, quantity) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        // Item already exists, update quantity
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      } else {
        // Add new item
        return [...prevItems, { ...product, quantity }];
      }
    });
  };

  // Remove item from cart
  const removeFromCart = async (productId) => {
    if (user) {
      try {
        // User is authenticated, remove from database
        await removeFromUserCart(productId);
        // Refresh cart from database
        const userCart = await getUserCart();
        setCartItems(userCart.items || []);
      } catch (error) {
        console.error('Error removing from cart:', error);
        // Fallback to local state
        removeFromCartLocal(productId);
      }
    } else {
      // Guest user, remove from localStorage
      removeFromCartLocal(productId);
    }
  };

  // Local cart removal
  const removeFromCartLocal = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // Update item quantity
  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;
    
    if (user) {
      try {
        // User is authenticated, update in database
        await updateCartItemQuantity(productId, quantity);
        // Refresh cart from database
        const userCart = await getUserCart();
        setCartItems(userCart.items || []);
      } catch (error) {
        console.error('Error updating cart quantity:', error);
        // Fallback to local state
        updateQuantityLocal(productId, quantity);
      }
    } else {
      // Guest user, update in localStorage
      updateQuantityLocal(productId, quantity);
    }
  };

  // Local quantity update
  const updateQuantityLocal = (productId, quantity) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity }
          : item
      )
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
