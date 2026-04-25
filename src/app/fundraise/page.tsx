import Link from 'next/link';
import { ArrowLeft, Settings, Bolt, TrendingUp, ShieldCheck, Factory, Sprout } from 'lucide-react';
import TopNavBar from '@/components/TopNavBar';
import Footer from '@/components/Footer';

export default function FundraisePage() {
  return (
    <>
      <TopNavBar />
      <main className="min-h-screen bg-[#fafaf5] pt-24 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-[#2E7D32] hover:text-[#1a1c19] transition-colors font-bold mb-12">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Link>

          <header className="mb-16">
            <span className="text-[#fdc411] font-black text-sm uppercase tracking-[0.2em] block mb-4">
              Scale With Us
            </span>
            <h1 className="text-5xl md:text-6xl font-black font-headline text-[#1a1c19] mb-6 leading-tight">
              Scaling Independent Production in Tanzania
            </h1>
            <p className="text-xl text-[#40493d] leading-relaxed">
              We are seeking investment to purchase our own dedicated coconut boring and water extraction equipment. This will allow us to break free from third-party co-packers, ensuring 100% quality control, perfect hygiene, and the capacity to meet Tanzania's growing demand for DAFU.
            </p>
          </header>

          {/* The Process */}
          <section className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[#2E7D32]/10 mb-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-[#f0fdf4] rounded-xl text-[#2E7D32]">
                <Factory className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-black font-headline text-[#1a1c19]">The Manufacturing Process</h2>
            </div>
            
            <div className="space-y-12">
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 shrink-0 bg-[#fdc411] rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">1</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Secure Setup (Pneumatic Clamping)</h3>
                  <p className="text-[#40493d] leading-relaxed">The coconut is firmly secured using a pneumatic system. This ensures that the coconut does not move or crack during the boring process, maintaining the integrity of the shell and preventing external contamination.</p>
                </div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 shrink-0 bg-[#2E7D32] text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">2</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Precision Drilling (Zero-Oxygen Environment)</h3>
                  <p className="text-[#40493d] leading-relaxed">This is the critical step. An SS304 stainless steel boring bit penetrates the shell in a completely sealed environment. This prevents oxygen from interacting with the coconut water, preserving its natural color, flavor, and nutrients.</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 shrink-0 bg-[#2E7D32] text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">3</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Inline Filtration</h3>
                  <p className="text-[#40493d] leading-relaxed">Immediately upon extraction, vacuum suction pulls the water directly through a series of 150-mesh filters. This removes any micro-fibers or shell particles instantly, resulting in crystal clear water.</p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6 items-start">
                <div className="w-16 h-16 shrink-0 bg-[#2E7D32] text-white rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg">4</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">Sealed Bottling</h3>
                  <p className="text-[#40493d] leading-relaxed">The filtered water is then flash-pasteurized to ensure safety without compromising taste, and finally hermetically sealed into our signature DAFU bottles, ready for distribution.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Capital Required */}
          <section className="bg-[#1a1c19] text-white rounded-3xl p-8 md:p-12 shadow-xl mb-12">
            <h2 className="text-3xl font-black font-headline mb-8 text-[#fdc411]">Capital Allocation & Tiers</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <Settings className="w-8 h-8 text-[#fdc411] mb-4" />
                <h4 className="font-bold text-lg mb-1">Entry-Level Unit</h4>
                <div className="text-2xl font-black text-white mb-2">$11,000 – $15,000</div>
                <p className="text-sm text-white/70 mb-4">Capacity: 800–1,000 coconuts/hr</p>
                <p className="text-xs text-white/50 italic">Best for market testing and first independent batch.</p>
              </div>

              <div className="bg-[#2E7D32] border border-[#2E7D32] p-6 rounded-2xl relative transform md:-translate-y-4 shadow-2xl shadow-[#2E7D32]/20">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#fdc411] text-[#1a1c19] text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm whitespace-nowrap">
                  Our Target Goal
                </div>
                <Bolt className="w-8 h-8 text-[#fdc411] mb-4" />
                <h4 className="font-bold text-lg mb-1">Mid-Range Industrial</h4>
                <div className="text-2xl font-black text-white mb-2">$20,000 – $48,000</div>
                <p className="text-sm text-white/90 mb-4">Capacity: 1,000–2,000 coconuts/hr</p>
                <p className="text-xs text-white/80 italic">Includes integrated filtration. Enables sustainable local scaling.</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
                <TrendingUp className="w-8 h-8 text-[#fdc411] mb-4" />
                <h4 className="font-bold text-lg mb-1">High-Capacity Line</h4>
                <div className="text-2xl font-black text-white mb-2">$136,000+</div>
                <p className="text-sm text-white/70 mb-4">Capacity: 1,500+ coconuts/hr</p>
                <p className="text-xs text-white/50 italic">24/7 operation. Our long-term scale goal.</p>
              </div>
            </div>

            <div className="mt-12 text-center">
              <button className="bg-[#fdc411] text-[#1a1c19] px-12 py-5 rounded-full font-black text-xl hover:scale-105 transition-transform shadow-lg shadow-[#fdc411]/20">
                Contact Us to Invest
              </button>
            </div>
          </section>

        </div>
      </main>
      <Footer />
    </>
  );
}
