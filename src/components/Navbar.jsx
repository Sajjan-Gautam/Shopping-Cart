 import {NavLink} from "react-router-dom";
 import { useState } from "react";
 import { useContext } from "react";
 import { CartContext } from "../context/CartContext";
function Navbar()
{
    const navClass = ({ isActive }) =>(
        isActive
      ? "text-cyan-600 font-semibold"
      : "text-slate-600 hover:text-cyan-600"
    );
    const {totalItems}=useContext(CartContext);
    const [isOpen,setIsOpen]=useState(false);
    return(
        <header className="w-full bg-[#FFFFFF]">
            <nav className="p-4 flex justify-between  items-center mx-auto">
                <div className="flex gap-4">
                    <button className="md:hidden text-3xl cursor-pointer z-[1001] relative"   onClick={()=>setIsOpen(!isOpen)}>{isOpen?"✕":"☰"}</button>
                
                    <div className="text-2xl text-black font-bold">AURA</div>
                </div>
                <div onClick={()=>setIsOpen(false)} className={`fixed inset-0 bg-black/40 transition-opacity z-[999] duration-300 ${isOpen? "opacity-100 visible": "opacity-0 invisible"}`}>
                </div>
                <div className={`fixed top-0 left-0 h-screen w-3/5 bg-[#F7F5F0] flex flex-col gap-4 shadow-lg items-center py-10 transition-transform duration-500 ease-in-out z-[1000] ${isOpen? "translate-x-0": "-translate-x-full"} `}>
                    <div className=" w-full flex flex-col items-center border-b border-black p-2">
                        <div className="text-xl">Browse </div>
                        <div className="text-xl font-bold text-black">Aura</div>
                    </div>
                    
                    <ul className="w-full flex flex-col text-xl text-black  mt-10">
                        <li className=" w-full border-b border-black text-center p-2 ">
                        <NavLink to="/"
                        onClick={() => setIsOpen(false)}>Home</NavLink>
                        </li>
                        <li  className=" w-full border-b border-black text-center p-2">
                        <NavLink to="/products"
                        onClick={() => setIsOpen(false)}>Products</NavLink>
                        </li>
                        <li  className=" w-full border-b border-black text-center p-2">
                        <NavLink to="/cart"
                        onClick={() => setIsOpen(false)}>Cart</NavLink>
                        </li>
                    </ul>
                </div>
                <div className="  flex gap-10">
                    <ul className="hidden  gap-10 text-base font-medium items-center text-black md:flex">
                    <li>
                        <NavLink to="/" className={navClass}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/products" className={navClass}>Products</NavLink>
                    </li>
                    <li>
                        <NavLink to="/cart" className={navClass}>Cart</NavLink>
                    </li>
                    </ul>
                   <div>
                        <NavLink to="/cart" className="relative inline-block text-xl">🛒 
                         <span className="absolute -top-0 -right-0 flex h-4 w-4 flex items-center justify-center rounded-full bg-[#126872] text-white font-medium text-[11px]">{totalItems}</span>
                        </NavLink>
                   </div>
                </div>
            </nav>
        </header>
    )
}
export default Navbar;