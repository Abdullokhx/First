

export default function Acard({ title, price, image }) {
  return (
    <div className="w-[310px] h-[493px] flex flex-col justify-center items-center mt-[80px] ">
      <img src={image} alt={title} className="w-[310px] h-[430px] " />
      <div className="w-[310px] h-[42px] mt-[22px] text-[#A0A0A0]">
        <h2 className="text-[16px] font-medium ">{title}</h2>
        <p className="text-[12px]">{price}</p>
      </div>
    </div>
  );
}