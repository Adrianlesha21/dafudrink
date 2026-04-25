export default function HygieneSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-secondary font-bold text-sm uppercase tracking-widest block mb-2">The DAFU Advantage</span>
          <h2 className="text-5xl md:text-6xl font-black font-headline text-primary mb-6 tracking-tight">Why Sealed Bottling Matters</h2>
          <p className="text-lg text-on-surface-variant">Street coconut water is fresh but exposed. DAFU seals yours before it ever touches open air.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="p-8 rounded-2xl border-2 border-primary/20 bg-primary/5 relative overflow-hidden">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">verified</span>
                </div>
                <h3 className="text-2xl font-black font-headline text-primary">DAFU Sealed Bottling</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  <span>Sealed bottling process</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  <span>Hermetically sealed to lock in electrolytes</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  <span>Zero additives, zero bacteria exposure</span>
                </li>
                <li className="flex items-center gap-3 text-on-surface">
                  <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                  <span>Portable freshness for your active lifestyle</span>
                </li>
              </ul>
            </div>
            <div className="p-8 rounded-2xl border-2 border-outline-variant/30 bg-surface-container-low grayscale-[0.5] opacity-80">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-zinc-400 flex items-center justify-center text-white">
                  <span className="material-symbols-outlined">block</span>
                </div>
                <h3 className="text-2xl font-black font-headline text-zinc-600">Traditional Open-Air</h3>
              </div>
              <ul className="space-y-3 text-on-surface-variant">
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-zinc-400 text-sm">cancel</span>
                  <span>Exposed to dust and environmental toxins</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-zinc-400 text-sm">cancel</span>
                  <span>Rapid nutrient oxidation upon opening</span>
                </li>
                <li className="flex items-center gap-3">
                  <span className="pl-6 block">Unregulated handling and storage</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="bg-secondary-container p-10 rounded-3xl flex flex-col justify-center">
              <span className="material-symbols-outlined text-5xl text-on-secondary-container mb-6">science</span>
              <h4 className="text-3xl font-black font-headline mb-4 text-on-secondary-container">Natural Isotonic Power</h4>
              <p className="text-on-secondary-container/80 text-lg leading-relaxed">
                DAFU is packed with magnesium, potassium, and sodium in perfect biological balance. Because it's sealed instantly, these electrolytes stay active and ready for your body.
              </p>
            </div>
            <div className="bg-primary p-10 rounded-3xl text-on-primary">
              <div className="flex items-center gap-4 mb-4">
                <span className="material-symbols-outlined text-4xl">shield_check</span>
                <h4 className="text-2xl font-black font-headline">Safety First</h4>
              </div>
              <p className="opacity-90 leading-relaxed">
                Every bottle of DAFU undergoes rigorous quality checks. We provide the pure taste of a fresh coconut with the hygiene standards of a world-class beverage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
