"use client";

const Hero = () => {
  return (
    <section className=" text-white px-4 md:px-12 lg:px-20 py-16">
      <p className="text-lg font-semibold md:font-bold mb-4">👋 HEY, I AM ERICA</p>
      <h1 className="text-[13.6vw] md:text-8xl font-bold leading-tight w-full md:w-[80vw] pl-5 md:pl-0 md:text-start">
        <span className="font-medium bg-gradient-hero   h-72 ">
          A YOUNG CREATIVE DESIGNER BASED IN SAN DIEGO
        </span>
      </h1>
      <div className="mt-8 flex gap-4 flex-wrap font-medium text-sm justify-around md:justify-start">
        <button className="bg-transparent border border-white px-6 py-2 rounded-full text-sm cursor-pointer hover:bg-white hover:text-black">
          MY WORKS
        </button>
        <button className="bg-white hover:bg-white/70 hover:text-white hover:border-white  text-black px-6 py-2 rounded-full text-sm cursor-pointer">
          LET’S TALK
        </button>
      </div>
      <style jsx>{`
        .bg-gradient-hero {
          background: linear-gradient(
            to bottom right,
            #fefaee 15.26%,
            #fcd68b 39.9%,
            #f9784c 63.25%,
            #9c356d 82.94%
          );
          background-clip: text;
          color: transparent;
        }
      `}</style>
    </section>
  );
};

export default Hero;
