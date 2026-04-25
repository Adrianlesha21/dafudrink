export default function ProductCarousel() {
  return (
    <section id="shop" className="py-24 px-6 bg-surface-container-low">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-secondary font-bold text-sm uppercase tracking-widest block mb-2">Our Collection</span>
            <h2 className="text-4xl md:text-5xl font-black font-headline text-primary tracking-tighter">Bottled Vitality</h2>
          </div>
          <div className="flex gap-4">
            <button className="w-14 h-14 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary-fixed transition-colors">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <button className="w-14 h-14 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary-fixed transition-colors">
              <span className="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="group bg-white rounded-xl p-8 transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-low mb-8 relative">
              <img
                alt="Original Coconut Water"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="/dafu_promo.png"
              />
              <div className="absolute top-4 right-4 bg-primary text-on-primary text-xs font-bold px-3 py-1 rounded-full">Classic</div>
            </div>
            <h3 className="text-2xl font-black font-headline mb-2">DAFU Original</h3>
            <p className="text-on-surface-variant mb-6">Our pure, naturally sweet, unflavored coastal coconut water.</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">TSH 2,500</span>
              <button className="p-3 bg-secondary-container rounded-full group-hover:scale-110 transition-transform flex items-center justify-center">
                <span className="material-symbols-outlined">add_shopping_cart</span>
              </button>
            </div>
          </div>
          <div className="group bg-white rounded-xl p-8 transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-low mb-8 relative">
              <img
                alt="Pineapple Coconut Water"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="/dafu_pineapple.png"
              />
            </div>
            <h3 className="text-2xl font-black font-headline mb-2">DAFU Pineapple</h3>
            <p className="text-on-surface-variant mb-6">Coconut water blended with a splash of tropical pineapple juice.</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">TSH 3,000</span>
              <button className="p-3 bg-secondary-container rounded-full group-hover:scale-110 transition-transform flex items-center justify-center">
                <span className="material-symbols-outlined">add_shopping_cart</span>
              </button>
            </div>
          </div>
          <div className="group bg-white rounded-xl p-8 transition-all hover:shadow-2xl hover:shadow-primary/5">
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface-container-low mb-8 relative">
              <img
                alt="Peach Mango Coconut Water"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                src="/dafu_peach_mango.png"
              />
            </div>
            <h3 className="text-2xl font-black font-headline mb-2">DAFU Peach Mango</h3>
            <p className="text-on-surface-variant mb-6">A smooth, sunny blend of fresh peach and sweet mango purees.</p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-primary">TSH 4,500</span>
              <button className="p-3 bg-secondary-container rounded-full group-hover:scale-110 transition-transform flex items-center justify-center">
                <span className="material-symbols-outlined">add_shopping_cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
