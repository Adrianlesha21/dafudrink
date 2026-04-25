export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20">
      <div className="absolute inset-0 z-0">
        <img
          alt="Tanzanian Coconut Plantation"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuANyK4awRy3lBKxNqm3zWtQYccw6-CXUeSJTXyNjuKDJKvm9Ede2Yh1bbPgBzSWKFL2e2jFP013UZ1jh2qXMpjv91Q-lN34ZH8hBq-OFYhpO8NOXyXU4YeDTleSL-0TLV98lyaZLlx125cXhDujLpTzrvI39VCQ-f0JeDYmcRsSHBprh51EUVArgHvVM2vUcAGFhuVYQtUAHp4wBYCFkA2o63GFRAZS6owtzDR_eLtIqCLny1omuElwJLVAynrrV3_FTd2JzVhjtspb"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10 items-center">
        <div className="space-y-6">
          <span className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-sm font-semibold tracking-wide uppercase">
            Direct from Dar es Salaam
          </span>
          <h1 className="text-6xl md:text-8xl font-black font-headline text-primary tracking-tight leading-[1.0]">
            Born in Ramadan. <br />
            Built for Tanzania.
          </h1>
          <p className="text-xl text-on-surface-variant max-w-lg leading-relaxed">
            We started small — local suppliers, hand-bottled, sold to fasting families during Ramadan 2025. The demand was real. Now we're scaling the right way.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="px-8 py-4 bg-primary text-on-primary rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl shadow-primary/20">
              Shop Now
            </button>
            <button className="px-8 py-4 bg-surface-container-high text-primary rounded-full font-bold text-lg border-2 border-primary/10 hover:bg-white transition-colors">
              How We Started
            </button>
          </div>
        </div>
        <div className="relative flex justify-center items-center">
          <div className="absolute w-[120%] aspect-square bg-primary-container/30 rounded-full blur-[100px]"></div>
          <img
            alt="DAFU Bottle and Fresh Coconut"
            className="relative z-10 w-full max-w-xl drop-shadow-2xl rounded-2xl"
            src="/dafu_promo.png"
          />
        </div>
      </div>
    </section>
  );
}
