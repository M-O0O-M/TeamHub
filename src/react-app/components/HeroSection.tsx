export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Primary gradient background matching CryptoApe style */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-[#E8F4FD] to-[#06ABE0]"></div>
      
      {/* Subtle overlay gradients */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#07BFFA]/20 via-transparent to-[#0496c6]/15 animate-pulse-slow"></div>
      <div className="absolute inset-0 bg-gradient-to-bl from-cyan-500/10 via-transparent to-[#06ABE0]/20 animate-float-slow"></div>
      
      {/* Geometric floating elements with CryptoApe-inspired colors */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Large floating orbs */}
        <div className="absolute top-16 left-8 w-32 h-32 bg-gradient-to-br from-[#06ABE0]/30 to-[#0496c6]/25 rounded-full blur-2xl animate-float-slow shadow-xl shadow-[#06ABE0]/20"></div>
        <div className="absolute top-32 right-16 w-40 h-40 bg-gradient-to-br from-[#07BFFA]/25 to-[#06ABE0]/30 rounded-full blur-3xl animate-float-reverse-slow delay-1000 shadow-2xl shadow-[#07BFFA]/15"></div>
        <div className="absolute bottom-32 left-16 w-28 h-28 bg-gradient-to-br from-[#0496c6]/35 to-[#06ABE0]/40 rounded-full blur-xl animate-float delay-500 shadow-lg shadow-[#0496c6]/25"></div>
        <div className="absolute bottom-16 right-32 w-36 h-36 bg-gradient-to-br from-[#06ABE0]/30 to-cyan-500/25 rounded-full blur-2xl animate-float-reverse delay-700 shadow-xl shadow-[#06ABE0]/20"></div>
        
        {/* Medium floating geometric shapes */}
        <div className="absolute top-1/3 left-1/5 w-20 h-20 bg-gradient-to-br from-[#07BFFA]/40 to-[#06ABE0]/45 rounded-full blur-lg animate-bounce-slow shadow-lg shadow-[#07BFFA]/25"></div>
        <div className="absolute bottom-1/3 right-1/5 w-24 h-24 bg-gradient-to-br from-[#0496c6]/35 to-[#06ABE0]/40 rounded-full blur-lg animate-bounce-slow delay-300 shadow-lg shadow-[#0496c6]/20"></div>
        <div className="absolute top-1/2 left-1/2 w-16 h-16 bg-gradient-to-br from-[#06ABE0]/40 to-cyan-400/35 rounded-lg rotate-45 blur-md animate-float delay-800 shadow-md shadow-[#06ABE0]/25"></div>
        
        {/* Sparkle elements */}
        <div className="absolute top-1/4 right-1/3 w-12 h-12 bg-gradient-to-br from-white/50 to-[#06ABE0]/30 rounded-full animate-pulse delay-200 blur-sm shadow-lg shadow-white/25"></div>
        <div className="absolute bottom-1/4 left-1/3 w-10 h-10 bg-gradient-to-br from-white/60 to-[#07BFFA]/35 rounded-full animate-pulse delay-800 blur-sm shadow-lg shadow-white/20"></div>
        <div className="absolute top-3/4 left-1/2 w-8 h-8 bg-gradient-to-br from-white/40 to-[#0496c6]/40 rounded-full animate-pulse delay-1200 blur-sm shadow-md shadow-white/20"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight">
              Meet Our <span className="text-[#06ABE0]">Exceptional Team</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-[#07BFFA] to-[#0496c6] mx-auto rounded-full shadow-lg shadow-[#06ABE0]/50"></div>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            At <strong className="text-[#06ABE0] font-bold">TeamHub</strong>, our success is driven by the passion, 
            expertise, and dedication of our exceptional team. We believe in fostering innovation and 
            delivering results through collaborative efforts.
          </p>
          
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Building Tomorrow's Solutions Today
            </h2>
            <p className="text-lg text-gray-600 font-medium">
              Together, we turn visionary ideas into impactful realities!
            </p>
          </div>

          <div className="pt-8">
            <button className="bg-gradient-to-r from-[#07BFFA] to-[#0496c6] text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-[#06ABE0]/50 transform hover:scale-105 transition-all duration-300 border-2 border-[#06ABE0]/20 backdrop-blur-sm hover:from-[#06ABE0] hover:to-[#0496c6]">
              Discover Our Team
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
