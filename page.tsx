"use client";

export default function HomePage() {
  return (
    <div className="bg-gradient-to-br from-blue-100 via-blue-50 to-white min-h-screen pt-24 px-4">

      
      <section className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">

        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-blue-800 leading-tight">
            Smart Solutions to <br /> Grow Your Business
          </h1>

          <p className="text-gray-600 mt-4">
            From startup setup to scaling strategies, Skylarka provides everything you need to succeed.
          </p>

          <div className="mt-6 flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg shadow cursor-pointer hover:text-gray-200 transition">
              Explore Solutions
            </button>
            <button className= " cursor-pointer hover:text-gray-200 transition bg-white text-blue-700 px-6 py-2 rounded-lg shadow">
              Get Started
            </button>
          </div>
        </div>

        <div className="hidden md:block">
          <img src="/blog.png" alt="blog" />
        </div>
      </section>

      
      <section className="max-w-6xl mx-auto mt-16 text-center">
        <h2 className="text-xl font-semibold text-blue-800 mb-6">
          Our Solutions
        </h2>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            "Startup Solutions",
            "Growth & Marketing",
            "Financial Solutions",
            "Online Presence",
            "Business Consulting",
            "Automation Tools",
          ].map((item, i) => (
            <div key={i} className="bg-white shadow rounded-xl p-4">
              <p className="font-medium text-blue-700">{item}</p>
              <p className="text-sm text-gray-500 mt-1">
                Description here
              </p>
            </div>
          ))}
        </div>
      </section>

      
      <section className="max-w-6xl mx-auto mt-16 text-center">
        <h2 className="text-xl font-semibold text-blue-800 mb-6">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            "Choose Your Solution",
            "Talk to Our Expert",
            "We Execute & Support",
          ].map((item, i) => (
            <div key={i} className="bg-white shadow rounded-xl p-4">
              <p className="font-medium">{item}</p>
              <p className="text-sm text-gray-500 mt-1">
                Description here
              </p>
            </div>
          ))}
        </div>
      </section>

      
      <section className="max-w-6xl mx-auto mt-16 text-center">
        <h2 className="text-xl font-semibold text-blue-800 mb-6">
          Why Choose Skylarka
        </h2>

        <div className="grid md:grid-cols-4 gap-4">
          {[
            "Trusted by Startups",
            "Experienced Team",
            "Affordable Pricing",
            "End-to-End Support",
          ].map((item, i) => (
            <div key={i} className="bg-white shadow rounded-xl p-4">
              <p className="font-medium">{item}</p>
              <p className="text-sm text-gray-500 mt-1">
                Description here
              </p>
            </div>
          ))}
        </div>
      </section>

     
      <section className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-6 items-start">

        
        <div className="space-y-4">
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-700">500+</h3>
            <p className="text-gray-500">
              businesses start successfully
            </p>
          </div>

          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-700">3x</h3>
            <p className="text-gray-500">
              Increased client growth
            </p>
          </div>
        </div>

        
        <div className="bg-white shadow-xl rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-4">
            Get a Free Consultation
          </h3>

          <div className="space-y-3">
            <input className="w-full border p-2 rounded" placeholder="Name" />
            <input className="w-full border p-2 rounded" placeholder="Phone" />
            <input className="w-full border p-2 rounded" placeholder="Business Type" />
            <input className="w-full border p-2 rounded" placeholder="Service Needed" />
            <textarea className="w-full border p-2 rounded" placeholder="Message" />
          </div>

          <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded cursor-pointer hover:text-gray-200 transition ">
            Get Free Consultation
          </button>
        </div>
      </section>

      
      <div className="flex justify-center mt-16 pb-10">
        <button className="bg-gradient-to-r from-blue-700 to-blue-500 text-white px-8 py-4 rounded-full shadow-lg cursor-pointer hover:text-gray-200 transition">
          Start Growing Your Business with Skylarka →
        </button>
      </div>
    </div>
  );
}