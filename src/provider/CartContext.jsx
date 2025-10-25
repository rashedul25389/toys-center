import { createContext, useState } from 'react';

export const CartContext = createContext();

const CartProvider = ({ children }) => {
    const [cartCount, setCartCount] = useState(0);

    const toggleCart = (isCarted) => {
        setCartCount((prev) => {
            const newCount = isCarted ? prev - 1 : prev + 1;
            return newCount < 0 ? 0 : newCount;
        });
    };

    return (
        <CartContext.Provider value={{ cartCount, toggleCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;
