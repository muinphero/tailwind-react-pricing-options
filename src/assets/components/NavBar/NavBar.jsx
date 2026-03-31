import React from "react";
import Link from "./Link";

const navigationData = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const NavBar = () => {
  return (
    <nav>
      <ul className="flex">
        {navigationData.map((item) => (
          <Link key={item.name} item={item}></Link>
        ))}
      </ul>

      {/* <ul className="flex items-center justify-center h-16 bg-gray-800 text-white">
        <li className="mr-10">
          <a href="/">Home</a>
        </li>
        <li className="mr-10">
          <a href="/about">About</a>
        </li>
        <li className="mr-10">
          <a href="/contact">Contact</a>
        </li>
      </ul> */}

      {/* <ul className="flex items-center justify-center h-16 bg-gray-800 text-white">
        {navigationData.map((item) => (
          <li key={item.name} className="mr-10">
            <a href={item.href}>{item.name}</a>
          </li>
        ))}
      </ul> */}
    </nav>
  );
};

export default NavBar;
