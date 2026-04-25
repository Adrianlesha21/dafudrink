export default function Testimonials() {
  return (
    <section className="py-24 bg-surface-container px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-4xl font-black font-headline text-primary mb-16">Loved by Tanzanians</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="flex text-secondary-container mb-4">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
            <p className="italic text-on-surface-variant mb-6">"Finally, a bottled coconut water that actually tastes like it's straight from the tree. DAFU is my gym companion."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img
                  alt="Fatuma"
                  className="w-full h-full object-cover"
                  src="/avatar_1.png"
                />
              </div>
              <div>
                <h5 className="font-bold font-headline">Fatuma K.</h5>
                <p className="text-xs text-on-surface-variant">Fitness Coach, Dar</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="flex text-secondary-container mb-4">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
            <p className="italic text-on-surface-variant mb-6">"Perfect for the kids. No sugar, just natural goodness. We order a crate every week through WhatsApp."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img
                  alt="Amir"
                  className="w-full h-full object-cover"
                  src="/avatar_2.png"
                />
              </div>
              <div>
                <h5 className="font-bold font-headline">Amir S.</h5>
                <p className="text-xs text-on-surface-variant">Parent, Dar es Salaam</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="flex text-secondary-container mb-4">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            </div>
            <p className="italic text-on-surface-variant mb-6">"The freshness is incredible. It feels good to support a local brand that's this high quality."</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img
                  alt="Neema"
                  className="w-full h-full object-cover"
                  src="/avatar_3.png"
                />
              </div>
              <div>
                <h5 className="font-bold font-headline">Neema J.</h5>
                <p className="text-xs text-on-surface-variant">Designer, Zanzibar</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
