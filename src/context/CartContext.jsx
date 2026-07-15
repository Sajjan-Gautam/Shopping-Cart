import { createContext, useEffect, useState} from "react";
export const CartContext= createContext();
 
export function CartProvider({children})
{
    const [cart,setCart]=useState(()=>{
        const savedCart=localStorage.getItem("products");
        return savedCart? JSON.parse(savedCart):[];
    });
    useEffect(()=>{
        localStorage.setItem("products",JSON.stringify(cart))
    },[cart])
    const addToCart=(product)=>{
        setCart(prev=>{
            const existing=prev.find(item=>item.id===product.id);
            if(existing)
            {
                return prev.map(item=>item.id===product.id?{...item, quantity:item.quantity+1}:item)
            }
            return [...prev,{...product,quantity:1}];
        });
    };
    const removeFromCart=(id)=>{
        setCart(prev=>prev.filter(item=>item.id!==id));
    };
    const updateQuantity=(id,amount)=>{
        setCart(prev=>prev.map(item=>item.id===id?{...item, quantity:item.quantity+amount}:item).filter(item=>item.quantity>0))
    }
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2);
    
  const ClearCart=()=>{
    setCart([]);
  }
  
  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, totalItems, totalPrice,ClearCart }}>
      {children}
    </CartContext.Provider>
  );
}