export default function TopNavBar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-zinc-950/70 glass-nav shadow-sm dark:shadow-none">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-6 h-20">
        <div className="flex items-center">
          <img src="/dafu_drink_logo.png" alt="DAFU Fresh Drink Logo" className="h-16 w-auto" style={{ height: '64px', width: 'auto' }} />
        </div>
        <div className="hidden md:flex items-center space-x-8 font-headline text-sm tracking-tight">
          <a className="text-green-900 dark:text-white font-bold border-b-2 border-green-800 pb-1" href="#home">
            Home
          </a>
          <a className="text-zinc-500 dark:text-zinc-400 hover:text-green-700 transition-colors" href="#shop">
            Shop
          </a>
          <a className="text-zinc-500 dark:text-zinc-400 hover:text-green-700 transition-colors" href="#story">
            Story
          </a>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-zinc-100/50 rounded-full transition-all scale-95 active:scale-90 flex items-center justify-center">
            <span className="material-symbols-outlined text-green-800">shopping_cart</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
