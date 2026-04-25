import { ArrowRight, Settings, Bolt, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function InvestSection() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* PART A: INTRO TEXT */}
        <div className="text-center mb-16">
          <span className="text-[#2E7D32] font-bold text-sm uppercase tracking-[0.2em] block mb-4">
            What We&apos;re Building Next
          </span>
          <h2 className="text-4xl md:text-5xl font-black font-headline text-[#1a1c19] mb-6 max-w-4xl mx-auto leading-tight">
            Tanzania&apos;s co-packers don&apos;t have the right machine. We&apos;re changing that.
          </h2>
          <p className="text-[#40493d] text-lg max-w-[680px] mx-auto leading-relaxed">
            To scale DAFU independently, we need to stop relying on third-party extraction. 
            The challenge: no co-packing facility in Tanzania currently owns dedicated 
            coconut boring and water extraction equipment. Without it, we cannot control 
            quality, hygiene, or production speed at scale. We are procuring this machinery ourselves.
          </p>
        </div>

        {/* PART B: MACHINE SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left Column - Machine Image */}
          <div className="relative group">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(46,125,50,0.15)] group-hover:shadow-[0_20px_60px_rgba(46,125,50,0.25)] transition-shadow duration-500">
              <img 
                src="/Precision coconut drilling machine process.png" 
                alt="Industrial Coconut Boring Machine" 
                className="w-full h-auto object-cover"
              />
              
              {/* Floating Annotation Badge */}
              <div className="absolute top-[25%] left-[45%] flex items-center">
                <div className="w-12 h-12 border-t-2 border-r-2 border-dashed border-[#2E7D32] rounded-tr-xl"></div>
                <div className="bg-white border-2 border-[#2E7D32] px-4 py-2 rounded-xl shadow-md -ml-2 -mt-2">
                  <p className="text-[#2E7D32] font-bold text-[12px] whitespace-nowrap">
                    Pneumatic SS304 boring head — the missing piece
                  </p>
                </div>
              </div>
            </div>
            <p className="mt-6 text-[12px] text-[#40493d] italic text-center">
              Reference: industrial coconut boring machine — Wenming WM-PKQS1000 class. 
              Currently absent from Tanzania&apos;s co-packing industry.
            </p>
          </div>

          {/* Right Column - Investment Tiers */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-[#2E7D32] mb-6">Procurement Investment Tiers</h3>
            
            <div className="space-y-4">
              {/* Card 1 */}
              <div className="bg-[#fafaf5] border-l-4 border-[#2E7D32] p-5 rounded-xl flex items-start gap-4 hover:translate-x-1 transition-transform">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Settings className="w-6 h-6 text-[#2E7D32]" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-[#1a1c19]">Entry-Level Unit</span>
                    <span className="text-[#2E7D32] font-black">$11,000 – $15,000</span>
                  </div>
                  <p className="text-sm text-[#40493d] font-medium mb-1">Capacity: 800–1,000 coconuts/hr</p>
                  <p className="text-xs text-[#40493d]/70 italic">Best for market testing and first independent batch</p>
                </div>
              </div>

              {/* Card 2 - Recommended */}
              <div className="bg-[#fafaf5] border-l-4 border-[#fdc411] p-5 rounded-xl flex items-start gap-4 relative hover:translate-x-1 transition-transform">
                <div className="absolute -top-3 left-4 bg-[#fdc411] text-[#1a1c19] text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-sm">
                  Recommended
                </div>
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <Bolt className="w-6 h-6 text-[#2E7D32]" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-[#1a1c19]">Mid-Range Industrial</span>
                    <span className="text-[#2E7D32] font-black">$20,000 – $48,000</span>
                  </div>
                  <p className="text-sm text-[#40493d] font-medium mb-1">Capacity: 1,000–2,000 coconuts/hr</p>
                  <p className="text-xs text-[#40493d]/70 italic">Includes integrated filtration — recommended target</p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-[#fafaf5] border-l-4 border-[#2E7D32] p-5 rounded-xl flex items-start gap-4 hover:translate-x-1 transition-transform">
                <div className="bg-white p-3 rounded-xl shadow-sm">
                  <TrendingUp className="w-6 h-6 text-[#2E7D32]" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-[#1a1c19]">High-Capacity Line</span>
                    <span className="text-[#2E7D32] font-black">$136,000+</span>
                  </div>
                  <p className="text-sm text-[#40493d] font-medium mb-1">Capacity: 1,500+ coconuts/hr</p>
                  <p className="text-xs text-[#40493d]/70 italic">24/7 operation — long-term scale goal</p>
                </div>
              </div>
            </div>

            <Link href="/fundraise" className="w-full bg-[#2E7D32] text-white py-5 rounded-full font-black text-lg flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-[#2E7D32]/20 group">
              Invest in DAFU
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* PART C: DIAGRAM EMBED BLOCK */}
        <div className="mt-20">
          <div className="w-full max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-[#2E7D32]/20 overflow-hidden">
            <div className="p-4 bg-[#f0fdf4] border-b border-[#2E7D32]/20 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-[#2E7D32]" />
                <h4 className="font-bold text-[#1a1c19] font-headline">Extraction Process Diagram</h4>
              </div>
              <span className="text-[10px] uppercase font-bold text-[#2E7D32] bg-white px-2 py-1 rounded shadow-sm border border-[#2E7D32]/10">Interactive</span>
            </div>
            
            <div className="relative p-6 bg-white flex flex-col items-center overflow-hidden">
              {/* SVG Diagram Wrapper for Responsiveness */}
              <div className="w-full overflow-x-auto pb-4">
                <div className="min-w-[800px] py-12 relative">
                  <div className="relative h-[200px] flex items-center justify-between px-10 z-10 block">
                    
                    {/* Phase 1 */}
                    <div className="relative z-10 text-center group cursor-pointer w-32 flex flex-col items-center">
                      <div className="w-20 h-20 bg-white rounded-full border-4 border-[#2E7D32] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <span className="text-3xl text-center">1</span>
                      </div>
                      <p className="mt-4 font-bold text-sm text-[#1a1c19]">Secure Setup</p>
                      {/* Tooltip */}
                      <div className="absolute top-24 left-1/2 -translate-x-1/2 mt-4 bg-white shadow-xl rounded-lg p-3 w-48 text-xs border border-[#2E7D32]/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        <strong className="block text-[#2E7D32] mb-1">Pneumatic Clamping</strong>
                        Secures the coconut for precision boring, preventing cracking.
                      </div>
                    </div>

                    {/* Phase 2 (Highlight) */}
                    <div className="relative z-10 text-center group cursor-pointer w-40 flex flex-col items-center">
                      <div className="w-28 h-28 bg-white rounded-full border-[6px] border-[#fdc411] flex items-center justify-center shadow-[0_0_30px_rgba(253,196,17,0.3)] group-hover:scale-110 transition-transform duration-300">
                         <span className="text-5xl">2</span>
                      </div>
                      <p className="mt-4 font-bold text-sm text-[#1a1c19]">Precision Drilling</p>
                      {/* Tooltip */}
                      <div className="absolute top-28 left-1/2 -translate-x-1/2 mt-4 bg-white shadow-xl rounded-lg p-3 w-56 text-xs border border-[#fdc411]/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        <strong className="block text-[#fdc411] mb-1">The Critical Step</strong>
                        SS304 bit penetrates the shell in a <span className="font-bold underline shadow-sm">sealed, zero-oxygen environment</span>.
                      </div>
                    </div>

                     {/* Phase 3 */}
                     <div className="relative z-10 text-center group cursor-pointer w-32 flex flex-col items-center">
                      <div className="w-20 h-20 bg-white rounded-full border-4 border-[#2E7D32] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <span className="text-3xl">3</span>
                      </div>
                      <p className="mt-4 font-bold text-sm text-[#1a1c19]">Filtration</p>
                       {/* Tooltip */}
                       <div className="absolute top-24 left-1/2 -translate-x-1/2 mt-4 bg-white shadow-xl rounded-lg p-3 w-48 text-xs border border-[#2E7D32]/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        <strong className="block text-[#2E7D32] mb-1">Inline Processing</strong>
                        Vacuum suction pulls water directly through 150-mesh filters.
                      </div>
                    </div>

                     {/* Phase 4 */}
                     <div className="relative z-10 text-center group cursor-pointer w-32 flex flex-col items-center">
                      <div className="w-20 h-20 bg-white rounded-full border-4 border-[#2E7D32] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                        <span className="text-3xl">4</span>
                      </div>
                      <p className="mt-4 font-bold text-sm text-[#1a1c19]">Sealed Bottling</p>
                       {/* Tooltip */}
                       <div className="absolute top-24 left-1/2 -translate-x-1/2 mt-4 bg-white shadow-xl rounded-lg p-3 w-48 text-xs border border-[#2E7D32]/20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                        <strong className="block text-[#2E7D32] mb-1">Hermetic Seal</strong>
                        Flash-pasteurized and sealed to lock in flavor and prevent oxidation.
                      </div>
                    </div>

                    {/* Connecting Lines Behind */}
                    <div className="absolute top-1/2 -translate-y-1/2 left-[10%] right-[10%] h-2 bg-gradient-to-r from-[#2E7D32]/30 via-[#fdc411] to-[#2E7D32]/30 z-0 rounded-full"></div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-2 text-[#40493d] text-sm">
                <p>Hover over each phase to see details of the sealed extraction methodology.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
