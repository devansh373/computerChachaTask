"use client";

import Image from "next/image";

const About = () => {
  return (
    <section className="bg-[#FEFAEE] py-10 px-4 md:px-12 lg:px-20 text-black ">
      <div className="flex flex-col-reverse lg:flex-row items-center gap-12 max-w-7xl mx-auto">
        {/* Image */}
        <div className="relative  w-[300px] md:w-[400px] lg:w-[480px] h-[646px]  ">
          <div className="w-full md:w-[80%] h-[30rem] md:h-full relative flex justify-center items-center">
            <Image
              src="/images/about-image-1.png"
              alt="Erica"
              className="w-full h-full block aspect-auto rounded-full  z-10"
              width={700}
              height={796}
            />
            <div className="about-image-css rounded-full"></div>
          </div>
        </div>

        {/* Text Content */}
        <div className="max-w-xl md:w-[80vw] w-full ">
          <p className="md:text-xl text-sm text-[#F9784CCC] font-bold mb-2 tracking-[2%]">ABOUT</p>
          <h2 className="text-3xl md:text-5xl font-medium leading-[100%] tracking-[-2%] mb-4 hidden md:block">
            CRAFTING UNIQUE <br />
            BRAND EXPERIENCES <br />
            SINCE 2014
          </h2>
          <h2 className="text-3xl w-full font-medium leading-[100%] tracking-[-2%] mb-4 block md:hidden pl-2 md:pl-0">
            <i>Crafting CUSTOMER EXPERIENCES SINCE 2014</i>
          </h2>
          <p className="text-gray-700 font-normal text-[16px] md:text-lg mb-6 leading-[140%] w-full md:w-[90%] pl-2 md:pl-0">
            With a Visual Arts degree, my journey began in graphic design,
            crafting logos and marketing materials. Video editing followed,
            where meticulous attention to detail set my work apart, and I
            ventured into 3D modeling for immersive experiences.
          </p>
          <button className="border border-[#171717] text-black px-6 py-2 rounded-full text-sm hover:bg-black hover:text-white transition w-full md:w-[12rem] cursor-pointer">
            SCHEDULE A CALL
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
