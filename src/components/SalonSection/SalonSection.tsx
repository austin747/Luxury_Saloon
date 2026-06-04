import { salonData } from "../../constant/Team";

export default function SalonSection() {
  return (
    <div className="w-full px-6 md:px-16 py-16">
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {salonData.map((item) => (
          <div key={item.id} className="flex flex-col items-center text-center">
            
            {/* Image Wrapper */}
            <div className="w-full overflow-hidden">
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-87.5 object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Title */}
            <h3 className="mt-6 text-lg tracking-widest font-medium">
              {item.title}
            </h3>

            {/* Button */}
            <button className="mt-4 border border-black px-6 py-2 text-sm tracking-widest hover:bg-black hover:text-white transition duration-300">
              {item.buttonText}
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}