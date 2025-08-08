// "use client";

// const Navbar = () => {
//   return (
//     <nav className="flex justify-between items-center py-6 px-4 md:px-12 lg:px-20 text-white ">
//       <div className=" font-semibold  text-sm text-[#FEFAEE]">ERICA JONES</div>
//       <span className="block md:hidden text-3xl scale-x-[1.5] font-extralight">=</span>
//       <ul className="hidden md:flex gap-6 text-sm text-[#FEFAEE99] font-medium">
//         <li>ABOUT ME</li>
//         <li>PORTFOLIO</li>
//         <li>SKILLS</li>
//         <li>SERVICES</li>
//         <li>TESTIMONIALS</li>
//       </ul>
//       <button className="hidden md:block bg-[#FEFAEE] text-[#171717] px-6 py-3 rounded-full text-sm font-medium">
//         GET IN TOUCH
//       </button>
//     </nav>
//   );
// };

// export default Navbar;

"use client";

import { useState } from "react";
// import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      <nav className="flex justify-between items-center py-6 px-4 md:px-12 lg:px-20 text-white relative z-50">
        {/* Logo */}
        <div className="font-semibold text-sm text-[#FEFAEE]">ERICA JONES</div>

        {/* Hamburger */}
        <button
          onClick={toggleMenu}
          className="block md:hidden text-3xl text-[#FEFAEE] scale-x-[1.5] font-extralight"
        >
          {/* {isOpen ? <IoClose /> : "="} */}
          {isOpen ? "X" : "="}
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-sm text-[#FEFAEE99] font-medium">
          <li>ABOUT ME</li>
          <li>PORTFOLIO</li>
          <li>SKILLS</li>
          <li>SERVICES</li>
          <li>TESTIMONIALS</li>
        </ul>

        {/* Desktop CTA */}
        <button className="hidden md:block bg-[#FEFAEE] text-[#171717] px-6 py-3 rounded-full text-sm font-medium cursor-pointer hover:bg-[#FEFAFF]">
          GET IN TOUCH
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed top-0 inset-0 bg-[#171717] text-[#EAE6DD] flex flex-col px-8 py-6 z-50  md:hidden"
          style={{
            backgroundImage:"url('/images/Ellipse 4.png')",
            backgroundRepeat:"no-repeat",
            backgroundPosition:"0 bottom"
              
              

          }}
        >
          <div className="flex justify-between items-center mb-10">
            <div className="text-sm font-semibold">ERICA JONES</div>
            <button onClick={toggleMenu} className="text-3xl">
              {/* <IoClose /> */}X
            </button>
          </div>
          <ul className="flex flex-col gap-6 text-xl font-light">
            <li>ABOUT ME</li>
            <li>PORTFOLIO</li>
            <li>SKILLS</li>
            <li>SERVICES</li>
            <li>TESTIMONIALS</li>
          </ul>
          <div className="mt-auto">
            <button className="mt-4 bg-[#FEFAEE] text-black w-full py-4 rounded-full font-medium text-sm">
              GET IN TOUCH
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
