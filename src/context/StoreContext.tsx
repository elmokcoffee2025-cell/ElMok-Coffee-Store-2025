// src/context/StoreContext.tsx
'use client';

import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';
import { Product, ProductWeight } from '@/data/products';

// تعريف هيكل المنتج في السلة
export type CartItem = {
    product: Product;
    weight: ProductWeight;
    quantity: number;
    id: string; // ID فريد للمنتج + الوزن (مثال: 101-250g)
};

// تعريف هيكل السياق
interface StoreContextType {
    cart: CartItem[];
    wishlist: number[]; // IDs المنتجات المفضلة
    addItemToCart: (product: Product, weight: ProductWeight, quantity: number) => void;
    removeItemFromCart: (itemId: string) => void;
    updateItemQuantity: (itemId: string, newQuantity: number) => void;
    toggleWishlist: (productId: number) => void;
    isInWishlist: (productId: number) => boolean;
    getCartTotal: () => number;
    getCartCount: () => number;
}

// القيمة الافتراضية للسياق
const defaultContextValue: StoreContextType = {
    cart: [],
    wishlist: [],
    addItemToCart: () => {},
    removeItemFromCart: () => {},
    updateItemQuantity: () => {},
    toggleWishlist: () => {},
    isInWishlist: () => false,
    getCartTotal: () => 0,
    getCartCount: () => 0,
};

export const StoreContext = createContext<StoreContextType>(defaultContextValue);

// مفاتيح التخزين
const CART_KEY = 'elmok_cart';
const WISHLIST_KEY = 'elmok_wishlist';

export const StoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const [wishlist, setWishlist] = useState<number[]>([]);

    // 1. تحميل الحالة من التخزين المحلي عند التحميل
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const storedCart = localStorage.getItem(CART_KEY);
            const storedWishlist = localStorage.getItem(WISHLIST_KEY);
            if (storedCart) setCart(JSON.parse(storedCart));
            if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
        }
    }, []);

    // 2. حفظ الحالة في التخزين المحلي عند التغيير
    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(CART_KEY, JSON.stringify(cart));
        }
    }, [cart]);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
        }
    }, [wishlist]);

    // 3. إضافة منتج للسلة
    const addItemToCart = useCallback((product: Product, weight: ProductWeight, quantity: number) => {
        const itemId = `${product.id}-${weight.label.replace(/\s/g, '')}`;

        setCart(prevCart => {
            const existingItemIndex = prevCart.findIndex(item => item.id === itemId);

            if (existingItemIndex > -1) {
                // تحديث الكمية إذا كان المنتج موجوداً
                const updatedCart = [...prevCart];
                updatedCart[existingItemIndex].quantity += quantity;
                return updatedCart;
            } else {
                // إضافة منتج جديد
                return [...prevCart, { product, weight, quantity, id: itemId }];
            }
        });
    }, []);

    // 4. إزالة منتج من السلة
    const removeItemFromCart = useCallback((itemId: string) => {
        setCart(prevCart => prevCart.filter(item => item.id !== itemId));
    }, []);

    // 5. تحديث كمية المنتج
    const updateItemQuantity = useCallback((itemId: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            removeItemFromCart(itemId);
            return;
        }
        setCart(prevCart => prevCart.map(item => 
            item.id === itemId ? { ...item, quantity: newQuantity } : item
        ));
    }, [removeItemFromCart]);

    // 6. إضافة/إزالة من المفضلة
    const toggleWishlist = useCallback((productId: number) => {
        setWishlist(prevList => {
            if (prevList.includes(productId)) {
                return prevList.filter(id => id !== productId);
            } else {
                return [...prevList, productId];
            }
        });
    }, []);
    
    // 7. التحقق من وجود المنتج في المفضلة
    const isInWishlist = useCallback((productId: number) => {
        return wishlist.includes(productId);
    }, [wishlist]);
    
    // 8. حساب إجمالي السلة
    const getCartTotal = useCallback(() => {
        return cart.reduce((total, item) => {
            const price = item.weight.discountPrice ?? item.weight.price;
            return total + price * item.quantity;
        }, 0);
    }, [cart]);
    
    // 9. حساب عدد المنتجات في السلة
    const getCartCount = useCallback(() => {
        return cart.reduce((count, item) => count + item.quantity, 0);
    }, [cart]);


    const contextValue: StoreContextType = {
        cart,
        wishlist,
        addItemToCart,
        removeItemFromCart,
        updateItemQuantity,
        toggleWishlist,
        isInWishlist,
        getCartTotal,
        getCartCount,
    };

    return (
        <StoreContext.Provider value={contextValue}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => useContext(StoreContext);