import { useNavigate } from "react-router-dom";
function Home()
{
    const navigate=useNavigate();
    return(
       <section className="flex-1 flex  justify-center  items-start  px-6 bg-[#F7F5F0]">
        <div className="flex flex-col mt-20 mx-auto items-center text-center sm:mt-30">
            <h1 className="text-5xl font-bold text-black tracking-tight">Discover Your Style</h1>
        <p className="text-xl font-normal text-[#555555] max-w-xl mt-6 mb-8 leading-relaxed"> Explore premium fashion, everyday essentials, and timeless collections curated just for you.</p>
        <button className="px-6 py-3 bg-[#126872] text-white text-base font-semibolded rounded-2xl transition-all duration-300 shadow-md cursor-pointer hover:bg-[#0D525A] hover:-translate-y-1  hover:shadow-xl"
        onClick={()=>navigate("/products")}
        >Shop Now</button>
        </div>
       </section>
    )
}
export default Home;