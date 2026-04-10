import React from "react";

export default function Details() {
  const steps = [
    { id: 1, title: "Create Account", icon: "👤", color: "bg-blue-400" },
    { id: 2, title: "Verify KYC", icon: "✔️", color: "bg-green-400" },
    { id: 3, title: "Order Products", icon: "📦", color: "bg-orange-400" },
    { id: 4, title: "Make Payment", icon: "💳", color: "bg-blue-600" },
    { id: 5, title: "Store in Warehouse", icon: "🏬", color: "bg-green-500" },
    { id: 6, title: "Sell Anywhere", icon: "🛍️", color: "bg-blue-500" },
  ];

  return (
    <section className="bg-white py-8 md:py-12 px-5 md:px-10 text-center -mt-5">

     
      <h2 className="text-lg md:text-2xl font-semibold text-blue-800">
        How Skylarka Works
      </h2>

      <p className="mb-6 md:mb-8 text-blue-700 text-sm md:text-base">
        Start Your Business in 7 Simple Steps
      </p>

      <div className="flex flex-col md:flex-row gap-8 items-center max-w-7xl mx-auto">

        
        <div className="w-full md:w-[40%] flex justify-center md:justify-start">

          <div className="relative">

            
            <div className="absolute left-[20px] top-0 bottom-0 w-[2px] bg-gray-300"></div>

            <div className="space-y-6">
              {steps.map((step) => (
                <div key={step.id} className="flex items-center">

                  
                  <div className="w-10 flex justify-center">
                    <div
                      className={`z-10 w-9 h-9 md:w-10 md:h-10 flex items-center justify-center rounded-full text-white text-sm md:text-base font-bold ${step.color}`}
                    >
                      {step.id}
                    </div>
                  </div>

                 
                  <div className="ml-6">
                    <div className="bg-gray-200 px-4 md:px-5 py-3 md:py-4 rounded-lg shadow flex items-center gap-3 w-[220px] md:w-[240px]">
                      <span className="text-lg md:text-xl">
                        {step.icon}
                      </span>
                      <p className="font-medium text-sm md:text-base">
                        {step.title}
                      </p>
                    </div>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>

        
        <div className="w-full md:w-[60%] flex justify-center">
          <img
            src="/business1.png"
            alt="business"
            className="w-[320px] sm:w-[420px] md:w-full max-w-[720px] h-auto object-contain"
          />
        </div>

      </div>

      
      <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4 px-2">
        <button className="bg-blue-600 text-white px-8 md:px-10 py-3 rounded-md w-full sm:w-auto cursor-pointer hover:text-gray-200 transition">
          Get Started Now
        </button>
        <button className="bg-gray-200 px-8 md:px-10 py-3 rounded-md w-full sm:w-auto cursor-pointer ">
          Request Demo
        </button>
      </div>

    </section>
  );
}