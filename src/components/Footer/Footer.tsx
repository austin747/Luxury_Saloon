import { useState } from "react";
import { SocialLinks } from "../../constant/Footer";
import { Rating } from "../../image";
import { NavLink } from "../../constant/Navlink";
import type { NavItem } from "../../constant/Navlink";

const Footer = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="bg-black text-white py-12">
      <div className="container mx-auto px-4">

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-4 gap-8">

          {/* Left Note */}
          <div>
            <p className="text-sm leading-6">
              <strong>PLEASE NOTE:</strong> We operate a 24 hour 50%
              cancellation policy and reserve the right to charge a 100%
              cancellation fee for any appointment cancelled within 24 hours
              of the booked appointment time.
            </p>

            <img src={Rating} className="mt-10 w-48" />
          </div>

          {/* Customer Assistance */}
          <div>
            <h3 className="mb-4 tracking-widest text-sm">
              CUSTOMER ASSISTANCE
            </h3>
            <ul className="space-y-2 text-sm">
              {NavLink.NAV_LINKS.map((item: NavItem) => (
                <li key={item.key}>
                  <a href={item.href} className="hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Empty spacer  */}
          <div></div>

          {/* VIP Section */}
          <div>
            <h3 className="mb-4 tracking-widest text-sm">
              BECOME A VIP
            </h3>

            <p className="mb-4 text-sm">
              Subscribe for regular email updates and news.
            </p>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border-b border-gray-500 bg-transparent py-2 mb-6 outline-none"
            />

            <div className="flex gap-4">
              {SocialLinks.map((social) => (
                <a key={social.id} href={social.link}>
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Accordion */}
        <div className="lg:hidden space-y-6">

          {/* Customer Assistance */}
          <div>
            <button
              onClick={() => toggle("customer")}
              className="w-full flex justify-between items-center py-3 border-b border-gray-700"
            >
              <span className="tracking-widest text-sm">
                CUSTOMER ASSISTANCE
              </span>
              <span>{openSection === "customer" ? "-" : "+"}</span>
            </button>

            {openSection === "customer" && (
              <ul className="mt-4 space-y-2 text-sm">
                {NavLink.NAV_LINKS.map((item: NavItem) => (
                  <li key={item.key}>
                    <a href={item.href} className="hover:underline">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* VIP */}
          <div>
            <button
              onClick={() => toggle("vip")}
              className="w-full flex justify-between items-center py-3 border-b border-gray-700"
            >
              <span className="tracking-widest text-sm">
                BECOME A VIP
              </span>
              <span>{openSection === "vip" ? "-" : "+"}</span>
            </button>

            {openSection === "vip" && (
              <div className="mt-4">
                <p className="mb-4 text-sm">
                  Subscribe for regular email updates and news.
                </p>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full border-b border-gray-500 bg-transparent py-2 mb-6 outline-none"
                />

                <div className="flex gap-4">
                  {SocialLinks.map((social) => (
                    <a key={social.id} href={social.link}>
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Note */}
          <div className="text-sm leading-6">
            <p>
              <strong>PLEASE NOTE:</strong> We operate a 24 hour 50%
              cancellation policy and reserve the right to charge a 100%
              cancellation fee for any appointment cancelled within 24 hours
              of the booked appointment time.
            </p>

            <img src={Rating} className="mt-6 w-40" />
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 text-center text-sm space-y-2">
          <p>© 2026 Jo Hansford</p>
          <p>Powered by Shopify</p>
        </div>

      </div>
    </div>
  );
};

export default Footer;