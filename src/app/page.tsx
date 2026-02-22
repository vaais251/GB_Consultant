import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* Hero Section */}
      <main className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-slate-900 opacity-95"></div>
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574246604907-eb16efcc27ac?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
        
        {/* Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto flex flex-col items-center">
          <span className="text-emerald-300 font-semibold tracking-wider uppercase text-sm mb-4">
            Discover the Northern Wonders
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6 drop-shadow-lg">
            GB Guide Initialized
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-slate-200 max-w-3xl mx-auto font-light leading-relaxed">
            Your premium gateway to the adventurous landscapes and rich culture of Gilgit-Baltistan. 
            Experience absolute trustworthiness and sleek modern design.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-emerald-500/30 transform hover:-translate-y-1">
              Start Exploring
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white rounded-full font-medium transition-all border border-white/20">
              View Destinations
            </button>
          </div>
        </div>

        {/* Feature Cards Bottom */}
        <div className="absolute bottom-10 w-full px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto hidden md:grid grid-cols-3 gap-6">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-white">
            <h3 className="font-bold text-lg mb-2">Premium Experience</h3>
            <p className="text-slate-300 text-sm">Curated itineraries and luxury stays.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-white">
            <h3 className="font-bold text-lg mb-2">Verified Guides</h3>
            <p className="text-slate-300 text-sm">Trustworthy local experts for every adventure.</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10 text-white">
            <h3 className="font-bold text-lg mb-2">Seamless Planning</h3>
            <p className="text-slate-300 text-sm">Book and manage everything effortlessly.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
