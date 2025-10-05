import React, { useState, useEffect } from 'react';
import { 
    Home, User, Settings, LogOut, Menu, ChevronDown, X, Code, Headset, Users 
} from 'lucide-react';
import './VerticalNavbar.css';
import navLinks from '../../utils/data';

const iconMap = {
    home: <Home size={24} />,
    user: <User size={24} />,
    settings: <Settings size={24} />,
    code: <Code size={24} />,
    users: <Users size={24} />, // Replaced 'UsersRound' with 'Users'
    headset: <Headset size={24} />,
};

const VerticalNavbar = ({ setIsSidebarOpen, isSidebarOpen }) => {
    const [subMenu, setSubMenu] = useState({});

    // Close sidebar when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isSidebarOpen && !event.target.closest('.vertical-navbar')) {
                setIsSidebarOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isSidebarOpen]);

    const toggleSubMenu = (menu) => {
        setSubMenu((prev) => ({ ...prev, [menu]: !prev[menu] }));
    };

    return (
        <div className={`vertical-navbar ${isSidebarOpen ? 'open' : ''}`}>
            <button
                className="menu-button"
                onClick={(e) => {
                    e.stopPropagation(); // Prevent immediate closing
                    setIsSidebarOpen(!isSidebarOpen);
                }}
            >
                {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            <nav className="nav-container">
                {navLinks.map((menu) => (
                    <NavItem
                        key={menu.title}
                        title={menu.title}




                        icon={iconMap[menu.icon] || <Home size={24} />} // Fallback to Home icon
                        isOpen={isSidebarOpen}
                        submenuOpen={subMenu[menu.title]}
                        toggleSubMenu={() => toggleSubMenu(menu.title)}
                        links={menu.sublinks}
                    />
                ))}
                <button className="logout">
                    <LogOut size={24} /> {isSidebarOpen && <span>Logout</span>}
                </button>
            </nav>
        </div>
    );
};

const NavItem = ({ title, icon, isOpen, submenuOpen, toggleSubMenu, links }) => (
    <div className="nav-item">
        <button 
            className="nav-button" 
            onClick={toggleSubMenu} 
            aria-expanded={submenuOpen}
        >
            {icon}
            {isOpen && <span>{title}</span>}
            {isOpen && <ChevronDown size={16} className={submenuOpen ? 'rotated' : ''} />}
        </button>
        {submenuOpen && isOpen && (
            <div className={`sub-links ${submenuOpen ? 'show' : ''}`}>







                {links.map((link) => (
                    <a key={link.url} href={link.url} className="sub-link">
                        {link.name}
                    </a>
                ))}
            </div>
        )}
    </div>
);

export default VerticalNavbar;
