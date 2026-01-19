import React from 'react'

const Footer = () => {
  return (
    <footer className=" border-t border-indigo-900 text-gray-400 mt-4">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-xl font-semibold text-indigo-500">
            PassMan
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Securely store, manage, and protect your passwords with
            end-to-end encryption and zero-trust architecture.
          </p>
        </div>

        {/* Product */}
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
            Product
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">Features</li>
            <li className="hover:text-indigo-400 cursor-pointer">Pricing</li>
            <li className="hover:text-indigo-400 cursor-pointer">Security</li>
            <li className="hover:text-indigo-400 cursor-pointer">Updates</li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
            Company
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">About</li>
            <li className="hover:text-indigo-400 cursor-pointer">Careers</li>
            <li className="hover:text-indigo-400 cursor-pointer">Blog</li>
            <li className="hover:text-indigo-400 cursor-pointer">Contact</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-sm font-semibold text-white tracking-wider uppercase">
            Legal
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="hover:text-indigo-400 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-indigo-400 cursor-pointer">Terms of Service</li>
            <li className="hover:text-indigo-400 cursor-pointer">Cookie Policy</li>
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-indigo-900 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} PassMan. All rights reserved.
      </div>
    </footer>
  );
};


export default Footer
