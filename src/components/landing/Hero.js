import React from "react";
import Button from "./Button";

export const Hero = () => {
  return (
    <section className="relative w-11/12 p-6 mx-auto bg-[#252525]  text-white min-h-screen grid grid-cols-12 gap-3 *:p-3">
      {/* Button (Contact Us) */}
      <Button />
      {/* Bento Grid */}
      <div className="col-span-3">1</div>
      <div className="col-span-9 rounded-4xl hero-image bg-no-repeat bg-cover"></div>
    </section>
  );
};
