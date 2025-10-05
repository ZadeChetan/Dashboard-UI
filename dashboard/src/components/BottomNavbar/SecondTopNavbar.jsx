import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./SecondTopNavbar.css";
import navLinks from "../../utils/data";

const SecondTopNavbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const navbarRef = useRef(null);

  const handleDropdownClick = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={navbarRef} className="second-top-navbar">
      {navLinks.map((menu, index) => (
        <div key={index} className="dropdown">
          <button
            className="dropdown-button"
            onClick={() => handleDropdownClick(menu.title)}
            aria-expanded={openDropdown === menu.title}
          >
            {menu.title}
          </button>

          {openDropdown === menu.title && (
            <div className="dropdown-menu">
              {menu.sublinks.map((sublink, subIndex) => (
                <Link
                  key={subIndex}
                  to={sublink.url}
                  target={sublink.url.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="dropdown-item"
                >
                  {sublink.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default SecondTopNavbar;
