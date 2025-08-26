import { useEffect, useState } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { Link } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Services", to: "/services" },
    { name: "Design Gallery", to: "/design-gallery" },
    { name: "Blogs", to: "/blogs" },
    { name: "Contact Us", to: "/contact" },
  ];

  const socialLinks = [
    { icon: <FaFacebookF size={20} />, href: "https://facebook.com", color: "hover:text-blue-500" },
    { icon: <FaInstagram size={20} />, href: "https://instagram.com", color: "hover:text-pink-400" },
    { icon: <FaWhatsapp size={20} />, href: "https://wa.me/16186164671", color: "hover:text-green-400" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 shadow-md ${
        scrolled ? " bg-[#c2b280]" : "bg-[#c2b280]"
      }`}
    >
      <div className="flex items-center justify-between px-6 text-white">
        {/* Logo */}
        <div className="flex items-center">
          <Link to="/">
            <img
              src="/logo-new.png"
              alt="Ever Trust Builders Logo"
              className={`transition-all duration-300 ${scrolled ? "w-40" : "w-36"} h-auto`}
            />
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="lg:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <HiX size={28} /> : <HiMenu size={28} />}
          </button>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden lg:flex justify-center space-x-6 font-medium">
          {navLinks.map(link => (
            <Link
              key={link.name}
              className="text-[#4D4725] hover:text-blue-400 text-lg"
              to={link.to}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Social Icons */}
        <div className="hidden  lg:flex space-x-4">
          {socialLinks.map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`${social.color} text-[#4D4725] text-xl`}
            >
              {social.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMenuOpen && (
        <div className="lg:hidden flex flex-col items-center bg-[#c2b280] text-white py-4 space-y-4 font-bold transition-all duration-300">
          {navLinks.map(link => (
            <Link
              key={link.name}
              className="text-[#4D4725] hover:text-blue-400 text-xl"
              to={link.to}
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <div className="flex space-x-4 pt-2">
            {socialLinks.map((social, idx) => (
              <a
                key={idx}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${social.color} text-[#4D4725]`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
