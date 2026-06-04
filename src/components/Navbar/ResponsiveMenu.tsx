import { useState } from "react";
import { NAV_LINKS } from "../../constant/Navlink";
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";

interface Props {
  showMenu: boolean;
  setMenu: (val: boolean) => void;
}

export default function ResponsiveMenu({ showMenu, setMenu }: Props) {
  const [openKey, setOpenKey] = useState<string>("");

  if (!showMenu) return null;

  return (
    <div className="lg:hidden fixed inset-0 z-50 flex">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black bg-opacity-40"
        onClick={() => setMenu(false)}
      />

      {/* Drawer */}
      <div className="relative w-72 bg-white h-full overflow-y-auto flex flex-col shadow-xl z-10">

        {/* Header */}
        <div className="flex justify-between items-center px-5 py-4 border-b border-gray-100">
          <p className="text-xs tracking-widest font-semibold">MENU</p>
          <button
            onClick={() => setMenu(false)}
            className="text-xl text-gray-500 hover:text-black"
          >
            ✕
          </button>
        </div>

        {/* Nav list */}
        <ul className="flex flex-col divide-y divide-gray-100">
          {NAV_LINKS.map((item) => (
            <li key={item.key}>

              {/* Top Row */}
              <div className="flex justify-between items-center px-5 py-3">
                <a
                  href={item.href}
                  className="text-xs tracking-widest font-medium"
                  onClick={() => setMenu(false)}
                >
                  {item.label}
                </a>

                {item.dropdown && (
                  <button
                    onClick={() =>
                      setOpenKey(openKey === item.key ? "" : item.key)
                    }
                    className="text-gray-400 text-sm px-2"
                  >
                    {openKey === item.key ? "−" : "+"}
                  </button>
                )}
              </div>

              {/* Accordion Dropdown */}
              {item.dropdown && openKey === item.key && (
                <div className="bg-gray-50 px-5 pb-3">
                  {item.dropdown.map((section, si) => (
                    <div key={si} className="mt-2">

                      {section.heading && (
                        <p className="text-xs font-bold tracking-widest text-gray-500 mb-1">
                          {section.heading}
                        </p>
                      )}

                      {section.items.map((child, ci) => (
                        <a
                          key={ci}
                          href={child.href || "#"}
                          className="block text-xs py-1 text-gray-600 hover:text-black"
                          onClick={() => setMenu(false)}
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        {/* Account + Social */}
        <div className="px-5 py-5 border-t border-gray-100 flex flex-col gap-4">

          {/* Social Icons */}
          <div className="flex items-center gap-4 text-lg">
            <a href="https://facebook.com" target="_blank">
              <FaFacebookF className="hover:text-gray-600" />
            </a>
            <a href="https://instagram.com" target="_blank">
              <FaInstagram className="hover:text-gray-600" />
            </a>
          </div>
          
          {/* Login */}
          <a
            href="/login"
            className="flex items-center gap-2 text-xs tracking-widest font-medium hover:underline"
            onClick={() => setMenu(false)}
          >
            <FaRegUser />
            LOGIN / REGISTER
          </a>

        {/* Footer CTA */}
        <div className="mt-auto px-5 py-5 border-t border-gray-100 flex flex-col gap-3">
          <a
            href="#booking"
            className="text-center text-xs tracking-widest border border-black py-2 hover:bg-black hover:text-white transition-colors"
          >
            MAKE A BOOKING
          </a>

          <a
            href="https://johansford.com/collections/shop"
            className="text-center text-xs tracking-widest bg-black text-white py-2 hover:bg-gray-800 transition-colors"
          >
            SHOP NOW
          </a>
        </div>
        

          

        </div>
      </div>
    </div>
  );
}