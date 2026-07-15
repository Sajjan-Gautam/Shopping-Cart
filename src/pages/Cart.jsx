import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import {useNavigate} from "react-router-dom";
function Cart()
{
    const navigate=useNavigate();
    const {cart,updateQuantity, removeFromCart,totalItems, totalPrice,ClearCart} =useContext(CartContext);
    return(
        <>
           {totalItems === 0 ? (
      <section className="flex-1 bg-[#F7F5F0] flex justify-center">
        <div className="mt-20 flex gap-4 flex-col items-center">
          <div className="text-3xl md:text-5xl">Your Cart Is Empty</div>
          <button
                className="py-2 px-4 bg-yellow-300 text-black rounded-xl text-xl shadow-md font-medium transition-all cursor-pointer duration-300 hover:bg-yellow-400 hover:-translate-y-1"
                onClick={() => navigate("/products")}
            >
               Go To Shopping
            </button>
        </div>
      </section>
    ) : (
     <section className="flex-1 bg-[#F7F5F0]">
    <div className="text-2xl font-semibold text-black text-center p-4 mb-8">
        Your Shopping Cart
    </div>

    <div className="px-4">
        <div className="mx-auto flex flex-col bg-white max-w-4xl p-4 rounded-xl shadow-md">
            {cart.map((product) => (
                <div
                    key={product.id}
                    className="flex justify-between items-center border-b py-4 border-[#E2E2E2]"
                >
                    <div className="flex gap-4 items-center">
                        <img
                            src={product.image}
                            className="w-[150px] h-[150px] rounded-xl"
                        />
                        <div className="flex flex-col gap-4">
                            <div className="text-xl text-black font-medium">
                                {product.name}
                            </div>
                            <div className="text-xl font-bold text-black">
                                ${product.price}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col justify-between gap-8 items-center">
                        <div
                            className="h-8 w-8 flex rounded-2xl items-center justify-center text-base transition-all duration-300 cursor-pointer hover:bg-gray-100"
                            onClick={() => removeFromCart(product.id)}
                        >
                            🗑️
                        </div>

                        <div className="flex gap-3 items-center">
                            <div
                                className="h-8 w-8 flex items-center justify-center bg-gray-300 shadow-md rounded-md text-xl font-bold cursor-pointer"
                                onClick={() => updateQuantity(product.id, -1)}
                            >
                                −
                            </div>

                            <div className="text-base font-bold text-black">
                                {product.quantity}
                            </div>

                            <div
                                className="h-8 w-8 flex items-center justify-center bg-gray-300 shadow-md rounded-md text-xl font-bold cursor-pointer"
                                onClick={() => updateQuantity(product.id, 1)}
                            >
                                +
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    </div>

    <div className="max-w-md rounded-xl mx-auto p-4 mt-10 mb-10 bg-white shadow-md flex flex-col items-center gap-2">
        <div className="text-center text-xl font-bold">TOTAL</div>

        <div className="flex gap-2">
            <p className="text-xl font-medium">Total Items:</p>
            <p className="text-xl font-bold text-black">{totalItems}</p>
        </div>

        <div className="flex gap-2">
            <p className="text-xl font-medium">Total Price:</p>
            <p className="text-xl font-bold text-black">${totalPrice}</p>
        </div>

        <div className="flex gap-4 mt-4">
            <button
                className="py-2 px-4 bg-yellow-300 text-black rounded-xl text-xl shadow-md font-medium transition-all cursor-pointer duration-300 hover:bg-yellow-400 hover:-translate-y-1"
                onClick={() => navigate("/products")}
            >
                Continue Shopping
            </button>

            <button className="py-2 px-4 bg-yellow-300 text-black rounded-xl text-xl shadow-md font-medium transition-all duration-300 cursor-pointer hover:bg-yellow-400 hover:-translate-y-1">
                Checkout
            </button>
        </div>
    </div>
    <div className="flex justify-center mb-10">
        <button className="py-2 px-4 bg-yellow-300 text-black rounded-xl text-xl shadow-md font-medium transition-all duration-300 cursor-pointer hover:bg-yellow-400 hover:-translate-y-1"
        onClick={()=>ClearCart()}
        >Clear Cart</button>
    </div>
</section>
    )}
        </>
    )
}
export default Cart;