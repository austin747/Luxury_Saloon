import { useState } from "react";
import { FaSearch, FaBars, FaRegUser } from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";
import {
  NAV_LINKS,
  ANNOUNCEMENT,
  ANNOUNCEMENT_HREF,
} from "../../constant/Navlink";
import type { NavItem } from "../../constant/Navlink";
import { Logo } from "../../image";
import ResponsiveMenu from "./ResponsiveMenu";
import { Link } from "react-router-dom";

const Dropdown = ({ item }: { item: NavItem }) => {
  const wide = item.key === "services" || item.key === "shop";

  return (
    <div
      className={`absolute top-full bg-white shadow-lg z-50 p-6
        ${wide
          ? "left-1/2 -translate-x-1/2 w-[calc(100vw-210px)] grid grid-cols-5 gap-6"
          : "left-0 w-44 flex flex-col gap-2"}
      `}
    >
      {item.dropdown!.map((section, si) => (
        <div key={si}>
          {section.heading && (
            <p className="font-bold tracking-widest text-sm mb-2">
              {section.heading}
            </p>
          )}

          {section.items.map((child, ci) => (
            <a
              key={ci}
              href={child.href || "#"}
              className="block text-sm py-0.5 hover:underline"
            >
              {child.label}
            </a>
          ))}
        </div>
      ))}
    </div>
  );
};

export default function NavBar() {
  const [active, setActive] = useState("");
  const [showMenu, setMenu] = useState(false);

  return (
    <div className="top-0 z-40 bg-primary">
      {/* Announcement */}
      <div className="bg-black text-white text-xs text-center py-2 tracking-wide px-4">
        <a href={ANNOUNCEMENT_HREF}>{ANNOUNCEMENT}</a>
      </div>

      {/* Logo Row */}
      <div className="flex justify-between items-center px-6 py-2 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden text-xl"
            onClick={() => setMenu(true)}
          >
            <FaBars />
          </button>
          <FaSearch className="hidden lg:block text-lg cursor-pointer" />
        </div>

        <img
          src={Logo}
          alt="logo"
          className="w-55 h-55 object-contain"
        />

        <div className="flex items-center gap-4 text-xl">
          <FaSearch className="lg:hidden cursor-pointer" />
          <Link to="/login">
            <FaRegUser className="cursor-pointer" />
          </Link>
          <CiShoppingCart className="cursor-pointer" />
        </div>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden lg:flex justify-center gap-8 py-5 text-xs tracking-widest border-b border-gray-100">
        {NAV_LINKS.map((item) => (
          <div
            key={item.key}
            className="relative"
            onMouseEnter={() => setActive(item.key)}
            onMouseLeave={() => setActive("")}
          >
            <a
              href={item.dropdown ? "#" : item.href}
              onClick={(e) => {
                if (item.dropdown) e.preventDefault();
              }}
              className="cursor-pointer hover:underline underline-offset-4"
            >
              {item.label}
            </a>

            {item.dropdown && active === item.key && (
              <Dropdown item={item} />
            )}
          </div>
        ))}
      </nav>

      {/* Mobile Menu */}
      <ResponsiveMenu showMenu={showMenu} setMenu={setMenu} />
    </div>
  );
}