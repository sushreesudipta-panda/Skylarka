"use client";

import { useState, useEffect } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import Link from "next/link"; 

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [shadow, setShadow] = useState(false);

  const [openModal, setOpenModal] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    date: "",
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    setError({ ...error, [name]: false });
  };

  const validate = () => {
    let newError = {};

    if (form.name.trim().length < 6) newError.name = true;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newError.email = true;
    if (!/^\d{10}$/.test(form.phone)) newError.phone = true;
    if (!form.date) newError.date = true;

    return newError;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
      return;
    }

    setSuccess(true);
  };

  const inputStyle = (field) =>
    `w-full p-2 rounded border outline-none ${
      error[field]
        ? "border-red-500 bg-red-50"
        : "border-gray-300 focus:border-blue-500"
    }`;

  const menu = [
    { name: "Product", path: "/product" },
    { name: "Solutions", path: "/solution" },
    { name: "Pricing", path: "/pricing" },
    { name: "Blog", path: "/blog" }, 
    { name: "Contact", path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setShadow(true);
      } else {
        setShadow(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 text-white transition-all duration-300">
        
        <div
          className={`max-w-7xl mx-auto px-6 py-4 flex items-center justify-between
          ${
            shadow
              ? "bg-blue-900/90 backdrop-blur-md shadow-lg"
              : "bg-gradient-to-r from-blue-900 to-blue-800 shadow-md"
          }`}
        >

          <Link href="/" className="flex items-center gap-4 ml-4">
            <img
              src="/skylogo.jpeg"
              alt="logo"
              className="w-7 h-7 object-contain"
            />
            <h1 className="text-xl font-bold tracking-wide m-0 cursor-pointer hover:text-gray-200 transition">
              SKYLARKA
            </h1>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8 text-sm font-medium">
              {menu.map((item, i) => (
                <li key={i}>
                  <Link
                    href={item.path}
                    className="cursor-pointer hover:text-gray-200 transition"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            
            <button
              onClick={() => {
                setOpenModal(true);
                setSuccess(false);
                setForm({ name: "", email: "", phone: "", message: "", date: "" });
                setError({});
              }}
              className="bg-blue-700 text-white px-4 py-2 rounded cursor-pointer hover:text-gray-200 transition"
            >
              Request Demo
            </button>
          </div>

          <div
            className="md:hidden text-2xl cursor-pointer"
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </div>
        </div>

        {open && (
          <div className="max-w-7xl mx-auto mt-2 bg-blue-700/95 backdrop-blur-md rounded-lg p-4 ml-3 mr-3 md:hidden">
            <ul className="flex flex-col gap-4 text-sm">
              {menu.map((item, i) => (
                <li key={i} className="border-b border-blue-400 pb-2">
                  <Link href={item.path} onClick={() => setOpen(false)}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

          
            <button
              onClick={() => {
                setOpen(false);
                setOpenModal(true);
                setSuccess(false);
                setForm({ name: "", email: "", phone: "", message: "", date: "" });
                setError({});
              }}
              className="text-blue-600 bg-white px-4 py-2 rounded w-full mt-3 cursor-pointer hover:text-gray-200 transition"
            >
              Request Demo
            </button>
          </div>
        )}
      </nav>

      
      {openModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div
            className="bg-white w-[90%] sm:w-[400px] h-[480px] rounded-lg p-6 relative flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => {
                setOpenModal(false);
                setSuccess(false);
              }}
              className="absolute top-3 right-3 text-xl"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-4 text-center">
              Request Demo
            </h2>

            {!success ? (

              <form onSubmit={handleSubmit} noValidate className="space-y-2 flex-1">

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  className={inputStyle("name")}
                />

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  className={inputStyle("email")}
                />

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className={inputStyle("phone")}
                />

                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className={`${inputStyle("date")} text-gray-500`}
                />

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your Message"
                  rows="4"
                  className="w-full border border-gray-300 p-2 rounded resize-none focus:border-blue-500 outline-none"
                />

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded mt-2 cursor-pointer hover:text-gray-200 transition"
                >
                  Submit
                </button>

              </form>

            ) : (

              <div className="flex-1 flex flex-col justify-center items-center text-center">
                <h3 className="text-green-600 text-lg font-semibold">
                  Form Submitted Successfully!
                </h3>
                <p className="text-gray-600 mt-2">
                  We will contact you soon.
                </p>
              </div>

            )}
          </div>
        </div>
      )}
    </>
  );
}