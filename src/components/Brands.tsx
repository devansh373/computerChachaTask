"use client";

import Image from "next/image";

const Brands = () => {
  return (
    <section
      className="py-12 px-4 md:px-12 lg:px-20 w-full h-[70vh] flex flex-col justify-center mt-[-10%] z-20"
      style={{
        backgroundImage:
          "linear-gradient(355deg, #FFFAEF 24.53%, #FCD68B 37.59%, #F9784C 50.72%, #9C356D 62.85%, #171717 76.83%)",
        //   backgroundPosition:"0vw 40vh ",
        //   backgroundSize:"100% 20%",
        //   backgroundRepeat:"no-repeat",
        //   backgroundColor:"#171717"
      }}
    >
      <div className="flex flex-wrap justify-around items-center  min-w-[100vw] translate-x-[-5%] md:min-w-full">
        <Image
          src={"images/Logo Wrapper.svg"}
          width={100}
          height={100}
          alt=""
          className="w-full hidden md:block"
        />
        <Image
          src={"/images/Logo-Wrapper-mobile.svg"}
          width={100}
          height={100}
          alt=""
          className="w-full block md:hidden"
        />
        {/* {brandLogos.map((src, idx) => (
          <Image
            key={idx}
            src={src}
            alt={`Brand ${idx}`}
            className="h-10 object-contain"
            width={100}
            height={100}
          />
        ))} */}
      </div>
    </section>
  );
};

export default Brands;
