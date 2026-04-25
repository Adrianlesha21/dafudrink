export default function OriginStorySection() {
  return (
    <section id="story" className="py-24 bg-surface-container-low border-none">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-black font-headline text-primary mb-16 tracking-tight">How DAFU Started</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          <div className="flex gap-6 animate-fade-up" style={{ animationDelay: '100ms' }}>
            <div className="w-14 h-14 bg-primary text-on-primary font-black rounded-full flex items-center justify-center shrink-0 text-xl shadow-lg shadow-primary/20">1</div>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold font-headline text-on-surface">We Found the Demand</h4>
              <p className="text-on-surface-variant leading-relaxed">During Ramadan 2025, we contracted trusted local coconut water suppliers along Tanzania&apos;s coast and put the product in people&apos;s hands for the first time.</p>
            </div>
          </div>
          <div className="flex gap-6 animate-fade-up" style={{ animationDelay: '200ms' }}>
            <div className="w-14 h-14 bg-primary text-on-primary font-black rounded-full flex items-center justify-center shrink-0 text-xl shadow-lg shadow-primary/20">2</div>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold font-headline text-on-surface">We Bottled It Ourselves</h4>
              <p className="text-on-surface-variant leading-relaxed">Without a factory line, we bottled and sealed DAFU by hand — keeping it hygienic, cold, and delivered directly to customers across Dar es Salaam.</p>
            </div>
          </div>
          <div className="flex gap-6 animate-fade-up" style={{ animationDelay: '300ms' }}>
            <div className="w-14 h-14 bg-primary text-on-primary font-black rounded-full flex items-center justify-center shrink-0 text-xl shadow-lg shadow-primary/20">3</div>
            <div className="space-y-2">
              <h4 className="text-2xl font-bold font-headline text-on-surface">We Sold Out</h4>
              <p className="text-on-surface-variant leading-relaxed">The first batch was gone before Ramadan ended. The proof was there: Tanzanians want a clean, local coconut water they can trust.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
