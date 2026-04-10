"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white px-6 md:px-6 pt-10 md:pt-12 overflow-hidden">

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-6">

          <div className="text-center md:text-left max-w-md mx-auto md:mx-0 md:ml-5 z-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold leading-tight">
              Anyone Can Start <br /> a Business with <br /> Skylarka
            </h1>

            <p className="mt-3 md:mt-4 text-blue-100 text-sm sm:text-base md:text-lg">
              Helping Students, Job Holders, Small Business
              Owners & Distributors Start Their Own Business.
            </p>

            <div className="mt-5 md:mt-6 flex gap-3 justify-center md:justify-start">

              <Link
                href="/signup"
                className="bg-blue-600 text-white px-4 py-2 rounded cursor-pointer hover:text-gray-200 transition inline-block"
              >
                Get Started Now
              </Link>

              <button
                onClick={() => setOpenModal(true)}
                className="bg-white text-blue-600 px-4 py-2 rounded cursor-pointer"
              >
                Watch Demo
              </button>
            </div>
          </div>

          <div className="flex justify-center md:justify-end items-end">
            <img
              src="/chart.png"
              alt="chart"
              className="w-[260px] sm:w-[320px] md:w-[450px] lg:w-[550px] xl:w-[650px]"
            />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-[60px]">
          <img
            src="/icon.png"
            alt="icon"
            className="absolute left-1/2 -translate-x-1/2 w-[200px] -bottom-[40px]"
          />
        </div>
      </section>

     
      {openModal && (
        <div
          className="fixed inset-0  flex items-center justify-center z-50 px-4"
          onClick={() => setOpenModal(false)}
        >
         
          <div
            className="relative bg-white rounded-xl shadow-2xl w-full max-w-3xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
           
            <div className="flex justify-between items-center px-4  ">
              <h3 className="text-lg font-semibold text-gray-700 pt-2 ">
                Demo Video
              </h3>

              <button
                onClick={() => setOpenModal(false)}
                className="text-gray-500 hover:text-red-500 text-xl pt-2 cursor-pointer"
              >
                ✕
              </button>
            </div>

           
<div className="">
  <div className="border-8 border-white rounded-lg overflow-hidden shadow-inner">
    <iframe
      className="w-full h-[220px] sm:h-[300px] md:h-[400px]"
      src="https://www.youtube.com/embed/gAWPm4tp3bE?autoplay=1"
      title="YouTube video player"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    ></iframe>
  </div>
</div>
          </div>
        </div>
      )}
    </>
  );
}