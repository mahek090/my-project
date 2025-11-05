import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-19">
      <div className="max-w-6xl mx-auto px-2 sm:px-4 lg:px-6 grid grid-cols-1 md:grid-cols-3 gap-10">

   
        <div>
          <h2 className="text-xl font-semibold text-blue-400 mb-4">Ecell-DCRUSTM</h2>
          <p className="text-gray-400">
            E-Cell is a platform that nurtures innovation, entrepreneurship, and startup culture among students
          </p>
        </div>

     
        <div>
          <h2 className="text-xl font-semibold mb-4 text-blue-400">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>

        
     <div className="text-center">
  <h2 className="text-xl text-blue-400 font-semibold mb-4">Follow Us</h2>
  <div className="flex justify-center space-x-6">
    <a href="#" className="hover:text-white"><FaFacebookF /></a>
    <a href="#" className="hover:text-white"><FaTwitter /></a>
    <a href="#" className="hover:text-white"><FaInstagram /></a>
    <a href="#" className="hover:text-white"><FaLinkedinIn /></a>
  </div>
</div>


      </div>

      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Ornyth Consulting. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;



