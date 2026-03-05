import React from "react";
import footerContact from "../UI/footerApi.json";
import { NavLink } from "react-router-dom";

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-10 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
        {footerContact.map((curData, index) => {
          const { title, details } = curData;
          return (
            <div key={index}>
              <h4 className="text-xl font-semibold mb-3">{title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed">{details}</p>
            </div>
          );
        })}
      </div>

      <div className="border-t border-gray-700 mt-6"></div>

      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
        <p className="text-center md:text-left mb-4 md:mb-0">
          &copy; 2024 All Rights Reserved{" "}
          <NavLink
            to="https://thapatechnical.shop/"
            target="_blank"
            className="text-blue-400 hover:underline"
          >
            Jitendra Saini
          </NavLink>
        </p>

        <ul className="flex space-x-6">
          <li>
            <NavLink to="/" className="hover:text-blue-400 transition">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" className="hover:text-blue-400 transition">
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </footer>
  );
};
