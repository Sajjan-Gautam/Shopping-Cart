import { BrowserRouter,Route,Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Product from "./pages/Product";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
function App()
{
  return(
   <BrowserRouter>
     <div className="min-h-screen w-full flex flex-col">
      <Navbar/>
      <main className=" flex flex-1">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/products" element={<Product/>}/>
          <Route path="/cart" element={<Cart/>}/>
        </Routes>
      </main>
    </div>
   </BrowserRouter>
  )
}
export default App;