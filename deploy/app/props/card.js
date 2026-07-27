

export default function Card({ title, description, image }) {
  return (
    <div className="w-[682px] h-[570px] flex flex-col justify-center items-center mt-[80px] ">
      <img src={image} alt={title} className="w-[657px] h-[440px] " />
      <div className="p-4 text-center">
        <h2 className="text-[27px] font-medium text-black">{title}</h2>
        <p className="text-black">{description}</p>
      </div>
    </div>
  );
}