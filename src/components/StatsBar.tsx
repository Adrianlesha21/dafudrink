export default function StatsBar() {
  return (
    <div className="relative z-20 -mt-16 max-w-5xl mx-auto px-6">
      <div className="bg-surface-container-highest/80 backdrop-blur-xl p-8 rounded-xl grid grid-cols-2 md:grid-cols-4 gap-8 text-center shadow-lg">
        <div className="flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">calendar_month</span>
          <span className="text-sm font-bold font-headline uppercase tracking-wider text-primary">Launched Ramadan 2025</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">check_circle</span>
          <span className="text-sm font-bold font-headline uppercase tracking-wider text-primary">First Batch Sold Out</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">handshake</span>
          <span className="text-sm font-bold font-headline uppercase tracking-wider text-primary">Local Contractors</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span className="material-symbols-outlined text-primary text-3xl">trending_up</span>
          <span className="text-sm font-bold font-headline uppercase tracking-wider text-primary">Now Scaling</span>
        </div>
      </div>
    </div>
  );
}
