import React, { useState } from 'react';
import CartContext from './CartContext';

const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);

    const toggleCart = (isCarted) => {
        setCartCount((prev) => (isCarted ? prev - 1 : prev + 1));
    };

    return (
        <CartContext.Provider value={{ cartCount, toggleCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;
