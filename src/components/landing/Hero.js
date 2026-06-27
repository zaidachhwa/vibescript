import React from "react";
import Button from "./Button";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import TransformButton from "./TransformButton";

export const Hero = () => {
  return (
    <section className="relative w-11/12 p-6 mx-auto bg-[#252525]  text-white min-h-screen grid grid-cols-12 gap-3 *:p-3">
      {/* Button (Contact Us) */}
      <Button />
      {/* Bento Grid */}
      <div className="col-span-3 flex flex-col items-start justify-between">
        <div className="-translate-x-32 translate-y-32 flex rotate-270 flex-col items-start justify-start">
          <h1 className="text-6xl tracking-wider font-bold uppercase font-satoshi">VibeScript</h1>
          <h2 className="text-lg font-semibold tracking-widest">Digital Agency</h2>
        </div>
        {/* Section2 data  */}
     
          {/* 1 */}
          <div className="space-y-6 mb-24">
            <h2 className="text-2xl font-satoshi">Follow Us</h2>
            <p className="text-lg font-semibold">By reaching out to connect with us you are taking the first step toward unlocking the full potential of your online presence</p>
            <div className="flex gap-6 *:cursor-pointer">
              <FaLinkedinIn  size={32}/>
              <FaFacebookF size={32}/>
              <FaInstagram  size={32}/>
            </div>
         

  
            

        </div>
        
      </div>
      <div className="col-span-9 rounded-[4rem] hero-image bg-no-repeat bg-cover "></div>
       <TransformButton/>
    </section>
  );
};


