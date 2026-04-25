export default function BentoGrid() {
  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-5xl font-black font-headline text-primary mb-6">Nature's Perfect Balance</h2>
          <p className="text-on-surface-variant text-lg">Beyond refreshing—it's a commitment to your health and the vibrant Tanzanian landscape.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          <div className="md:col-span-2 bg-primary rounded-xl p-8 flex flex-col justify-end text-on-primary relative overflow-hidden">
            <img
              alt="Hydration"
              className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDKmm5hR3rlWK9XKCwWxlSsPRBlckMIS3o4YLk-xWyLU1HqPuZ6w30PWJm2FX_D3bvXZNrr378ww9MNoz54c0JPfMI9V4r7qclv7rCXoGkzcjk1oaslmzUcHB3DTtGn44dQ1X7phgYo8zHA7-sUUoqUASvWi68_Gepo5Vqqj8-0pjyf_-vjRJ09OF9cs6ERnst6hRRl5Ce25YByJOG9uYbgmNzzSQVDSdXSIylnJyDkXkJp1shu1kw5SIhGaW5u2Sd7I2vMz-GVUkL"
            />
            <h3 className="text-4xl font-bold font-headline mb-2 relative z-10">Superior Hydration</h3>
            <p className="relative z-10 max-w-md opacity-90">Nature's own isotonic drink, packed with potassium and essential electrolytes for rapid rehydration.</p>
          </div>
          <div className="bg-secondary-container rounded-xl p-8 flex flex-col justify-between text-on-secondary-container">
            <span className="material-symbols-outlined text-4xl">science</span>
            <div>
              <h3 className="text-2xl font-bold font-headline mb-1">No Additives</h3>
              <p className="text-sm opacity-80">0% Added sugar. 0% Artificial flavors. 100% Pure coconut essence.</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-8 flex flex-col items-center justify-center text-center border border-outline-variant/10">
            <div className="w-16 h-16 bg-primary-fixed rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
            </div>
            <h3 className="text-xl font-bold font-headline">Sourced Locally</h3>
            <p className="text-sm text-on-surface-variant mt-2">Empowering farmers across coastal Tanzania.</p>
          </div>
          <div className="md:col-span-2 bg-tertiary rounded-xl p-8 flex items-center gap-8 text-on-tertiary">
            <div className="hidden md:block w-40 h-40 rounded-lg overflow-hidden shrink-0">
              <img
                alt="Electrolytes"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAbsm_CfPe9ACyjkKcaHA6JxHMzLMniBWe2n-gMNPzk1MSyFD92Hxgo6DUHUqMkvisaqsgoejE6aS3nKhbguc0f_xp4vf7RdsA9qoNVeFroK1sUxNCcSbuWKjXsiwdWbA6kDoEZ5LTsxYWPN9sYKdkn07u_0jcCzadoKMRi_iD7K7N6puRLl3bf9veR7wwFz92wkaxHXAYq91_ruehKCgAUJKVuTJHFoG54cipQeIJUXC4Wevzdqse8CTyOcHN8iUAF30mXxiqGJdhV"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold font-headline mb-2">Clean Processing</h3>
              <p className="opacity-90">Magnesium, Potassium, and Sodium in perfect biological balance, preserved through our sterile extraction process.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
