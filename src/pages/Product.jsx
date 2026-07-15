import productsArray from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
function Product()
{
    const {addToCart}=useContext(CartContext);
    return(
       <section className="flex-1 bg-[#F7F5F0]">
        <div className="w-full bg-teal-100 text-xl font-semibold tracking-tighter p-4 text-center mb-10">Shop-New Collection</div>
        <div className="max-w-7xl mx-auto px-4  grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
            {productsArray.map((p)=>(
                <div key={p.id} className="p-4 flex flex-col gap-2 h-full bg-white  border-2 border-[#E2E2E2] rounded-xl shadow-md">
                    <img src={p.image} className="w-full h-60 rounded-2xl object-cover"/>
                    <div className="font-semibold text-base text-black ">{p.name}</div>
                    <p className="text-black font-medium text-xl">${p.price}</p>
                    <button
                     className="py-2 px-6 bg-yellow-300 text-black text-base mt-auto  w-full font-medium rounded-2xl cursor-pointer transition-all duration-300 hover:bg-yellow-400 hover:-translate-y-1"
                     onClick={()=>addToCart(p)}>Add to Cart</button>
                </div>
            ))}
        </div>
       </section>
    )
}
export default Product;