export default function Footer() {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-primary-container rounded-xl overflow-hidden relative min-h-[300px] flex items-center p-12">
          <div className="absolute inset-0 z-0">
            <img
              alt="Delivery Background"
              className="w-full h-full object-cover opacity-20"
              src="/dafu_delivery.png"
            />
          </div>
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center w-full">
            <div className="text-on-primary-container">
              <h2 className="text-4xl md:text-5xl font-black font-headline mb-4">Quick Delivery to Your Door</h2>
              <p className="text-xl opacity-90 mb-8">Order DAFU directly via WhatsApp for same-day delivery in Dar es Salaam.</p>
              <button className="bg-[#2E7D32] text-white px-8 py-4 rounded-full flex items-center gap-3 font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-[#2E7D32]/30">
                <span className="material-symbols-outlined text-2xl">two_wheeler</span>
                Order Quick Delivery
              </button>
            </div>
            <div className="hidden md:block">
              <img
                alt="Delivery Scooter"
                className="w-full max-w-sm mx-auto drop-shadow-2xl rounded-lg"
                src="/dafu_delivery.png"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="w-full rounded-t-[3rem] mt-20 bg-zinc-50 dark:bg-zinc-900 border-none tonal-shift">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto px-8 py-16 font-body text-sm leading-relaxed">
          <div className="space-y-6">
            <div className="text-xl font-black text-green-900 dark:text-green-50 font-headline uppercase">DAFU</div>
            <p className="text-zinc-500 dark:text-zinc-400">Tanzanian Excellence in Hydration. Pure, Local, Sustainable, and Hygienic.</p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:text-green-600 transition-all" href="#">
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:text-green-600 transition-all" href="#">
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
          </div>
          <div className="space-y-4">
            <h6 className="font-bold text-green-800 dark:text-green-400 uppercase tracking-widest text-xs">Explore</h6>
            <ul className="space-y-2">
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Our Story</a></li>
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Products</a></li>
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Sustainability</a></li>
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Wholesale</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h6 className="font-bold text-green-800 dark:text-green-400 uppercase tracking-widest text-xs">Quick Links</h6>
            <ul className="space-y-2">
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Privacy Policy</a></li>
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Terms of Service</a></li>
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Shipping Info</a></li>
              <li><a className="text-zinc-500 dark:text-zinc-400 hover:text-green-600 transition-all" href="#">Contact Us</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h6 className="font-bold text-green-800 dark:text-green-400 uppercase tracking-widest text-xs">Newsletter</h6>
            <p className="text-zinc-500 dark:text-zinc-400">Get the latest tropical updates.</p>
            <div className="flex">
              <input className="bg-surface-container-high border-none rounded-l-full px-4 py-2 w-full focus:ring-1 focus:ring-primary outline-none" placeholder="Email address" type="email" />
              <button className="bg-primary text-on-primary px-4 py-2 rounded-r-full flex items-center justify-center">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-zinc-200/10 py-8 text-center text-zinc-400 text-xs">
          © 2025 DAFU Fresh Drink Tanzania.
        </div>
      </footer>
    </>
  );
}
