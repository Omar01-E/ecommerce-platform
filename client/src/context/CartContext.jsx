import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  TOGGLE_SIDEBAR: 'TOGGLE_SIDEBAR',
  LOAD_CART: 'LOAD_CART',
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.LOAD_CART:
      return { ...state, items: action.payload };

    case CART_ACTIONS.ADD_ITEM: {
      const existingIndex = state.items.findIndex(
        (item) => item._id === action.payload._id
      );

      let newItems;
      if (existingIndex >= 0) {
        newItems = state.items.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: Math.min(item.quantity + (action.payload.quantity || 1), item.stock) }
            : item
        );
      } else {
        newItems = [...state.items, { ...action.payload, quantity: action.payload.quantity || 1 }];
      }

      return { ...state, items: newItems, isSidebarOpen: true };
    }

    case CART_ACTIONS.REMOVE_ITEM: {
      const newItems = state.items.filter((item) => item._id !== action.payload);
      return { ...state, items: newItems };
    }

    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { id, quantity } = action.payload;
      if (quantity <= 0) {
        return { ...state, items: state.items.filter((item) => item._id !== id) };
      }
      const newItems = state.items.map((item) =>
        item._id === id ? { ...item, quantity: Math.min(quantity, item.stock) } : item
      );
      return { ...state, items: newItems };
    }

    case CART_ACTIONS.CLEAR_CART:
      return { ...state, items: [] };

    case CART_ACTIONS.TOGGLE_SIDEBAR:
      return { ...state, isSidebarOpen: action.payload ?? !state.isSidebarOpen };

    default:
      return state;
  }
};

const initialState = {
  items: [],
  isSidebarOpen: false,
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('omars-store_cart');
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          dispatch({ type: CART_ACTIONS.LOAD_CART, payload: parsedCart });
        }
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage:', error);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('omars-store_cart', JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (product, quantity = 1) => {
    dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: { ...product, quantity } });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: CART_ACTIONS.UPDATE_QUANTITY, payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
  };

  const toggleSidebar = (open) => {
    dispatch({ type: CART_ACTIONS.TOGGLE_SIDEBAR, payload: open });
  };

  // Computed values
  const itemCount = state.items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = state.items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingPrice = subtotal > 100 ? 0 : subtotal > 0 ? 9.99 : 0;
  const taxPrice = subtotal * 0.08;
  const total = subtotal + shippingPrice + taxPrice;

  const isInCart = (productId) => state.items.some((item) => item._id === productId);
  const getItemQuantity = (productId) => {
    const item = state.items.find((item) => item._id === productId);
    return item ? item.quantity : 0;
  };

  const value = {
    items: state.items,
    isSidebarOpen: state.isSidebarOpen,
    itemCount,
    subtotal,
    shippingPrice,
    taxPrice,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    toggleSidebar,
    isInCart,
    getItemQuantity,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
