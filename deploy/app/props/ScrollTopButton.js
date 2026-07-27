"use client";

export default function ScrollTopButton() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      className="w-[82px] h-[82px] bg-black text-white flex flex-col justify-center items-center absolute right-0 cursor-pointer"
    >
      <h1 className="text-[16px]">GO</h1>
      <h1 className="text-[16px]">Up</h1>
    </button>
  );
}
