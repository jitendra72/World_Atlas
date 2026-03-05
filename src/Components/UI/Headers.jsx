
// import { NavLink } from "react-router-dom";
// import { GiHamburgerMenu } from "react-icons/gi";
// import { useState } from "react";

// export const Headers = () => {
//   const [show, setShow] = useState(false);

//   const handleButtonToggle = () => {
//     setShow(!show);
//   };

//   return (
//     <header className="bg-gray-800 text-white">
//       <div className="max-w-[900px] mx-auto flex justify-between items-center p-4">
//         <div className="Logo">
//           <NavLink to="/" className="text-2xl font-bold">
//             WorldAtlas
//           </NavLink>
//         </div>

//         <nav
//           className={`${
//             show ? "block" : "hidden"
//           } w-full absolute top-[64px] left-0 bg-gray-800 md:static md:block md:w-auto`}
//         >
//           <ul className="flex flex-col md:flex-row gap-4 p-4 md:p-0">
//             <li>
//               <NavLink
//                 to="/"
//                 end
//                 className={({ isActive }) =>
//                   isActive ? "text-blue-500" : undefined
//                 }
//               >
//                 Home
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/about"
//                 className={({ isActive }) =>
//                   isActive ? "text-blue-500" : undefined
//                 }
//               >
//                 About
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/country"
//                 className={({ isActive }) =>
//                   isActive ? "text-blue-500" : undefined
//                 }
//               >
//                 Country
//               </NavLink>
//             </li>
//             <li>
//               <NavLink
//                 to="/contact"
//                 className={({ isActive }) =>
//                   isActive ? "text-blue-500" : undefined
//                 }
//               >
//                 Contact
//               </NavLink>
//             </li>
//           </ul>
//         </nav>

//         <div className="ham-menu md:hidden">
//           <button onClick={handleButtonToggle} className="text-2xl">
//            <GiHamburgerMenu />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// };

import { NavLink } from "react-router-dom";
import { GiHamburgerMenu } from "react-icons/gi";
import { useState } from "react";

export const Headers = () => {
  const [show, setShow] = useState(false);

  const handleButtonToggle = () => {
    setShow(!show);
  };

  return (
    <header className="bg-gray-800 text-white relative">
      <div className="max-w-[900px] mx-auto flex justify-between items-center p-4">

        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold">
          WorldAtlas
        </NavLink>

        {/* Nav */}
        <nav
          className={`
            ${show ? "block" : "hidden"}
            absolute left-0 top-full w-screen bg-gray-800
            md:static md:block md:w-auto
          `}
        >
          <ul className="flex flex-col md:flex-row gap-4 p-4 md:p-0 text-center md:text-left">
            <li><NavLink to="/" end className={({isActive}) => isActive ? "text-blue-500" : ""}>Home</NavLink></li>
            <li><NavLink to="/about" className={({isActive}) => isActive ? "text-blue-500" : ""}>About</NavLink></li>
            <li><NavLink to="/country" className={({isActive}) => isActive ? "text-blue-500" : ""}>Country</NavLink></li>
            <li><NavLink to="/contact" className={({isActive}) => isActive ? "text-blue-500" : ""}>Contact</NavLink></li>
          </ul>
        </nav>

        {/* Hamburger */}
        <button onClick={handleButtonToggle} className="md:hidden text-2xl">
          <GiHamburgerMenu />
        </button>

      </div>
    </header>
  );
};
