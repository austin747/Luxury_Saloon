export default function ContactForm() {
  return (
    <section className="w-full min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <div className="w-full max-w-4xl">
        {/* Title */}
        <h1 className="text-center text-2xl md:text-3xl tracking-widest mb-12">
          CONTACT US
        </h1>

        {/* Form */}
        <form className="space-y-8">
          {/* Name + Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-[0.3em] mb-2">
                NAME
              </label>
              <input
                type="text"
                className="w-full border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="block text-xs tracking-[0.3em] mb-2">
                EMAIL
              </label>
              <input
                type="email"
                className="w-full border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs tracking-[0.3em] mb-2">
              MESSAGE
            </label>
            <textarea
              rows={6}
              className="w-full border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-black resize-none"
            ></textarea>
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-black text-white px-10 py-3 tracking-widest text-sm hover:bg-gray-800 transition"
            >
              SEND
            </button>
          </div>

          {/* Footer note */}
          <p className="text-center text-sm text-gray-600 mt-6">
            This site is protected by hCaptcha and the hCaptcha Privacy Policy
            and Terms of Service apply.
          </p>
        </form>
      </div>
    </section>
  );
}