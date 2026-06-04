

function Newsletter() {
  return (
    <div className="w-full py-20 px-5 text-center bg-gray-300">

      <h2 className="text-lg font-normal tracking-widest mb-10 uppercase text-black">
        BECOME A JO HANSFORD VIP AND SIGN UP
      </h2>

      <div className="flex justify-center max-w-md mx-auto mb-6 border border-gray-300">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 p-3 border-none outline-none text-sm"
        />

        <button className="px-5 bg-black text-white text-xs tracking-widest cursor-pointer">
          SUBSCRIBE
        </button>
      </div>

      <p className="max-w-2xl mx-auto text-sm leading-relaxed text-gray-700">
        Sign up to our newsletter to become a Jo Hansford VIP! Be the first to hear
        about new trends and treatments, salon news and exclusive promotions.
      </p>

    </div>
  );
}

export default Newsletter;