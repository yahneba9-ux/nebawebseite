import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { supabaseDb } from '@/lib/supabase-db';

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
  slug: string;
}

interface CartStore {
  items: CartItem[];
  user: string | null;
  setUser: (userId: string) => void;
  addItem: (item: Omit<CartItem, 'id'>) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  loadCart: (userId: string) => Promise<void>;
  syncWithServer: () => Promise<void>;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      user: null,
      
      setUser: (userId: string) => {
        set({ user: userId });
        // Load cart when user is set
        get().loadCart(userId);
      },
      
      addItem: async (newItem) => {
        const { items, user } = get();
        
        if (!user) {
          // Guest mode - only update local state
          const existingItem = items.find(item => item.productId === newItem.productId);
          
          if (existingItem) {
            set({
              items: items.map(item =>
                item.productId === newItem.productId
                  ? { ...item, quantity: item.quantity + newItem.quantity }
                  : item
              )
            });
          } else {
            set({
              items: [...items, { ...newItem, id: `${newItem.productId}-${Date.now()}` }]
            });
          }
          return;
        }

        // Logged in user - sync with Supabase
        await supabaseDb.addToCart(user, newItem.productId, newItem.quantity);
        
        // Update local state
        const existingItem = items.find(item => item.productId === newItem.productId);
        
        if (existingItem) {
          set({
            items: items.map(item =>
              item.productId === newItem.productId
                ? { ...item, quantity: item.quantity + newItem.quantity }
                : item
            )
          });
        } else {
          set({
            items: [...items, { ...newItem, id: `${newItem.productId}-${Date.now()}` }]
          });
        }
      },
      
      removeItem: async (productId) => {
        const { user, items } = get();
        
        if (user) {
          await supabaseDb.removeFromCart(user, productId);
        }
        
        set({
          items: items.filter(item => item.productId !== productId)
        });
      },
      
      updateQuantity: async (productId, quantity) => {
        const { user } = get();
        
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        
        if (user) {
          await supabaseDb.updateCartItem(user, productId, quantity);
        }
        
        set({
          items: get().items.map(item =>
            item.productId === productId
              ? { ...item, quantity }
              : item
          )
        });
      },
      
      clearCart: async () => {
        const { user } = get();
        
        if (user) {
          await supabaseDb.clearCart(user);
        }
        
        set({ items: [] });
      },
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
      
      loadCart: async (userId: string) => {
        try {
          const result = await supabaseDb.getCartItems(userId);
          
          if (result.error) {
            console.error('Error loading cart:', result.error);
            return;
          }
          
          const cartItems: CartItem[] = result.data?.map(item => ({
            id: item.id,
            productId: item.productId,
            name: item.product.name,
            price: Number(item.product.price),
            image: item.product.images?.[0] || '/placeholder.jpg',
            quantity: item.quantity,
            slug: item.product.slug
          })) || [];
          
          set({ items: cartItems });
        } catch (error) {
          console.error('Error loading cart:', error);
        }
      },
      
      syncWithServer: async () => {
        const { user, items } = get();
        
        if (!user) return;
        
        try {
          // Get current server cart
          const result = await supabaseDb.getCartItems(user);
          
          if (result.error) {
            console.error('Error syncing cart:', result.error);
            return;
          }
          
          // For now, we'll just load the server cart
          // In a real app, you might want to merge local and server carts
          await get().loadCart(user);
        } catch (error) {
          console.error('Error syncing cart:', error);
        }
      }
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({ items: state.items, user: state.user })
    }
  )
);