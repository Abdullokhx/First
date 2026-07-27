import img from "./Desk.jpg";
import img2 from "./Propimg.png";
import img3 from "./Laptop.png"
import mag from "./magsafe.png"
import riser from "./riser.png"
import stand from "./stand.png"
import monitorstand from "./monitorstand.png"
import random from "./random.png"
import Card from "./props/card"
import Acard from "./props/acard"

export default function Home() { 
  return <>
  <div className=" w-[1440px] h-[4374px] mx-auto  ">
   <div className="w-[1440px] h-[504px] bg-[url(./Desk.jpg)] bg-cover bg-center flex items-center justify-center">
   <div className="w-[1382px] h-[198px] text-white flex items-center justify-center flex-col">
     <h1 className="text-[43px] font-bold">The Desk Shelf System</h1>
     <p className="text-[15px]">Available in Walnut or Maple</p>
     <button className="w-[220px] h-[40px] bg-transparent cursor-pointer text-white mt-[20px] rounded-none hover:rounded-2xl hover:bg-white/15 hover:backdrop-blur-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.18)] hover:scale-[1.02] transition-all duration-500 ease-out">LEARN MORE</button>
   </div>
   </div>
    <div className="w-[579px] h-[153px] text-black flex items-center justify-center flex-col mt-[80px]  mx-auto">
     <h1 className="text-[43px] font-bold">Design Inspires</h1>
     <p className="text-[15px] text-[#A0A0A0]">Build your dream workspace, so you can get your best work done.</p>
     <button className="w-[220px] h-[40px] bg-transparent cursor-pointer text-black mt-[20px] rounded-none hover:rounded-2xl hover:bg-black/20 hover:text-white hover:backdrop-blur-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.18)] hover:scale-[1.02] transition-all duration-500 ease-out">LEARN MORE</button>
   </div>
   <div className="w-[1365px] h-[570px] flex mx-auto">
    <Card image={img2.src}  title="Desk Pads" description="LEARN MORE" />
        <Card image={img3.src}  title="Laptop Stands" description="LEARN MORE" />
   </div>
   <div className="w-[1286px] h-[69px] mx-auto text-center mt-[220px] mb-20 ">
    <h1 className="text-[33px]">Featured Products</h1>
    <p className="text-[#A0A0A0] text-[15px] ">See What’s Trending Right Now</p>
    <h1 className="text-9xl mx-auto">...</h1>
   </div>
   <div className="w-[1340px] h-[493px] flex mx-auto gap-[25px] mt-2">
    <Acard image={mag.src}  title="Walnut MagSafe Stand" price="$120" />
    <Acard image={riser.src}  title="Walnut Laptop Riser" price="$150" />
    <Acard image={stand.src}  title="Walnut iPad Stand" price="$80" />
    <Acard image={monitorstand.src}  title="Walnut Monitor Stand" price="$100" />
   </div>
   <div className="w-[1440px] h-[504px] mt-[200px] bg-[url(./Setup.jpg)]  bg-cover bg-center flex items-center justify-center mb-[120px]">
   <div className="w-[1382px] h-[192px] text-white flex items-center justify-center flex-col ">
    <h1 className="text-[68px] font-bold">Home Office Inspiration</h1>
    <p className="text-[15px]">Working from home can be a challenge—see some creative solutions to get it just right.</p>
         <button className="w-[220px] h-[40px] bg-transparent cursor-pointer text-white mt-[20px] rounded-none hover:rounded-2xl hover:bg-white/15 hover:backdrop-blur-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.18)] hover:scale-[1.02] transition-all duration-500 ease-out">LEARN MORE</button>
   </div>
   </div>
   <div className="w-[1116px] h-[126px] text-center mx-auto  ">
    <h1 className="text-[34px]">Made The Hard Way</h1>
    <p className="text-[16px] text-[#A0A0A0] text-wrap ">
      Our signature craftsmanship has been honed over a decade of manufacturing innovation here in Portland, Oregon. We combine the skills of our small in-house team with the collective strength of collaborators throughout the US to deliver quality products worth investing in.
    </p>
   </div>
   <img src={random.src} className="mx-auto mt-[23px]" />
   <div className=" w-[960px] h-[110px] mx-auto flex flex-col justify-center items-center mt-[90px] mb-[120px]">
    <h1 className="text-[34px]  ">We Hope You'll Join Us</h1>
    <button className="w-[250px] h-[40px] bg-transparent cursor-pointer text-black mt-[20px] rounded-none hover:rounded-2xl hover:bg-[#847f51] hover:text-white hover:backdrop-blur-xl hover:shadow-[0_0_20px_rgba(255,255,255,0.18)] hover:scale-[1.02] transition-all duration-500 ease-out text-wrap"><p className="text-wrap w-[250px]">READ MORE ABOUT OUR STORY</p></button>
   </div>
   <div className="w-[1340px] h-[404px] bg-[#9AA8B1] mx-auto flex flex-col items-center justify-center ">
    <div className="w-[1049px] h-[163px] items-center flex flex-col justify-center text-white  ">
      <h1 className="text-[43px]">Design Inspires</h1>
      <p className="text-[14px]">Build your dream workspace, so you can get your best work done.</p>
    </div>
   </div>
  </div>
  </>
}
