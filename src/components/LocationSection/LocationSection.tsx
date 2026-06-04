export default function LocationSection() {
  return (
    <section className="relative w-full h-125 md:h-150 overflow-hidden">
      
      {/* Inline keyframes  */}
      <style>
        {`
          @keyframes zoomOut {
            0% {
              transform: scale(1.15);
            }
            100% {
              transform: scale(1);
            }
          }
        `}
      </style>

      {/* Background Image with zoom-in on load */}
      <img
        src="/src/assets/Images/johansford.jpg"
        alt="Mayfair Location"
        className="absolute inset-0 w-full h-full object-cover 
                   scale-[1.15] 
                   animate-[zoomOut_1.6s_ease-out_forwards] 
                   hover:scale-105 transition-transform duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-6 md:px-16">
        <div className="bg-white max-w-md w-full p-8 shadow-lg">
          
          <h2 className="text-xl tracking-widest font-semibold text-gray-800 mb-4">
            MAYFAIR
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            48 South Audley Street <br />
            London <br />
            W1K 2QB
          </p>

          <h3 className="font-semibold text-gray-900 mb-2">
            Opening Times:
          </h3>

          <p className="text-gray-700 mb-2">
            Monday - Saturday: 8.30am–6.00pm
          </p>

          <p className="text-gray-700 mb-6">
            Sunday: 11:00am – 6:00pm
          </p>

          <a
            href="https://www.google.com/maps?q=48+South+Audley+Street+London+W1K+2QB"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-black text-white px-6 py-3 text-sm tracking-widest hover:bg-gray-800 transition"
          >
            GET DIRECTIONS
          </a>

        </div>
      </div>
    </section>
  );
}