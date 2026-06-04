import { useEffect, useState } from "react";
import { Logo } from "../../image";

export default function Popup() {
  const [open, setOpen] = useState(false)

    useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  if (!open) return null;


  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">
      
      <div
        className="bg-white w-full max-w-lg p-6 md:p-10 relative text-center max-h-[90vh] overflow-y-auto"
      >
        
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-4 text-xl"
        >
          ✕
        </button>
        <img
          src={Logo}
          alt="logo"
          className="w-55 h-55 object-contain mx-auto mb-6"
        />



        <h2 className="text-sm tracking-widest mb-4">
          BY APPOINTMENT
        </h2>

        <h3 className="text-sm tracking-widest mb-6">
          TO HM THE QUEEN
        </h3>

        <p className="mb-6 text-sm leading-relaxed">
          We are honoured and proud to be awarded the Royal Warrant,
          a prestigious honour to our founder Jo Hansford for her services
          to HM Queen Camilla.
        </p>

        <p className="mb-6 text-sm">
          Be the first to hear about new trends, treatments, salon news and
          10% off your Jo Hansford expert colour care online order.
        </p>

        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 border p-3 outline-none"
          />

          <button className="bg-black text-white px-6 tracking-widest">
            SUBSCRIBE
          </button>
        </div>
      </div>
    </div>
  )
}