import { TiSocialLinkedinCircular } from "react-icons/ti";
import { FaFacebook } from "react-icons/fa6";
import { AiFillTwitterCircle } from "react-icons/ai";

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-black ">

      <div className="bg-gray-100 py-4 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
         
          <ul className="hidden md:flex gap-6 mb-4 md:mb-0 text-sm md:text-base">
            <li>Company</li>
            <li className="border-l-2 pl-2 border-gray-500">Access</li>
            <li className="border-l-2 pl-2 border-gray-500">Careers</li>
            <li className="border-l-2 pl-2 border-gray-500">Blog</li>
          </ul>

         
          <div className="flex gap-4 text-2xl text-gray-500">
            <span className="text-3xl"><TiSocialLinkedinCircular /></span>
            <span><FaFacebook /></span>
            <span><AiFillTwitterCircle /></span>
          </div>
        </div>
      </div>

      
      <div className="hidden md:block bg-gray-50 py-10 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 text-black">
          <div>
            <h3 className="font-bold mb-3">Company</h3>
            <p>About Us</p>
            <p>Careers</p>
            <p>Blog</p>
          </div>

          <div className="border-l-2 border-gray-500 pl-4">
            <h3 className="font-bold mb-3">Product</h3>
            <p>Features</p>
            <p>Pricing</p>
          </div>

          <div className="border-l-2 border-gray-500 pl-4">
            <h3 className="font-bold mb-3">Resources</h3>
            <p>Help Center</p>
            <p>FAQs</p>
          </div>

          <div className="border-l-2 border-gray-500 pl-4">
            <h3 className="font-bold mb-3">Contact</h3>
            <p>info@skylarka.com</p>
            <p>+91-7815029550</p>
          </div>
        </div>
      </div>

      
      <div className="bg-gray-100 py-4 px-6 text-center text-black text-sm hidden md:block">
        © 2026 Skylarka. All rights reserved.
      </div>

    </footer>
  );
}