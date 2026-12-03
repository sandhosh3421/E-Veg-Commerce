import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({children}) {

    const [cart, setCart] = useState([]);

    function handleAddToCart(veggie) {
     console.log("Adding vegetable:", veggie);
        setCart(currentCart => {
            const existingItem = currentCart.find(item => String(item.id) === String(veggie.id));
            if (existingItem) {
                return currentCart.map(item =>
                     String(item.id) === String(veggie.id) ? {
                        ...item, 
                        quantity: item.quantity + 1
                     } : item
                );
            }
            return [
                ...currentCart, {
                    ...veggie,
                    quantity : 1
                }
            ];
        })
    }

    function handleUpdateQty(id, change){
    console.log("Quantity updated");
        setCart(currentCart => currentCart.map(item => 
            String(item.id) === String(id)?{
                ...item,
                quantity: item.quantity + change
            } : item
        ).filter(item => item.quantity>0));
    }

    const totalCost = cart.reduce(
        (total, item) => total + Number(item.price) * item.quantity, 0
    );
    
    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const value = {
        cart,
        totalItems,
        totalCost,
        handleAddToCart,
        handleUpdateQty
    }

    return(
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext);

    if(context === null) {
        throw new Error("useCart must be used inside a CartProvider");
    }
    return context;
}