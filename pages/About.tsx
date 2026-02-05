import React from 'react';

const About: React.FC = () => {
  return (
    <div className="w-full mesh-bg-home min-h-screen py-8 lg:py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      <div className="flex-1 flex flex-col lg:flex-row gap-8 lg:gap-12 min-h-[600px] max-w-[1440px] w-full">
        
        {/* Left Card: Vision */}
        <div className="w-full lg:w-1/2 flex flex-col">
            <div className="glass-panel h-full rounded-[2rem] p-8 sm:p-12 lg:p-16 flex flex-col justify-between overflow-hidden relative group">
                {/* Grain Overlay */}
                <div className="absolute inset-0 opacity-30 pointer-events-none mix-blend-overlay" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDUvsje3H2lCf9CANZFByPZHh5b8biggH97_MSt8qNLxD2FIMRwHuYVfQNG6kAJDXVtCrSdVPhjCmAXM0GQjTpXrSsFQva1Lt90HDTuwcOUO7QI0Tqft90d7jF_e7nGTLrmShukwBYO2e1Z6WQSG9rfI2Hsa07SLzNlfjlEsX0b82rEJ8clmSjUUevLwWw9TldzQDmeWtbyJ5LDQS1Fp6oNFsQx1WzJyRpnkD6vLGy35za1BpYofdCaCcyHDnVGgE0D1EOO00skhMk')"}}></div>
                
                <div className="relative z-10 flex justify-between items-start mb-12">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                        <span className="text-xs tracking-[0.2em] text-white/50 font-mono uppercase">Mission Statement</span>
                    </div>
                    <div className="px-3 py-1 rounded-full border border-white/10 text-[10px] text-white/40 font-mono bg-white/5">
                        v.2026.03
                    </div>
                </div>

                <div className="relative z-10">
                    <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] mb-8 chrome-text">
                        A Vision <br/>
                        <span className="italic font-light text-white/90">for 2026</span>
                    </h1>
                    <div className="space-y-6 text-lg text-white/70 max-w-lg leading-relaxed font-light border-l border-white/10 pl-6">
                        <p>
                            We are constructing the digital infrastructure for tomorrow's reality. By merging art with advanced engineering, we don't just predict the future—we render it pixel by pixel.
                        </p>
                        <p>
                            Our mission is to dissolve the barrier between user intent and digital response, creating fluid, intuitive experiences that feel like magic.
                        </p>
                    </div>
                </div>

                <div className="relative z-10 mt-12 pt-8 border-t border-white/5 flex items-center gap-6">
                    <div className="flex -space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 border-2 border-[#151118]"></div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-300 border-2 border-[#151118]"></div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-rose-400 border-2 border-[#151118] flex items-center justify-center text-[10px] font-bold text-white">+8</div>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-bold text-white">Visionaries</span>
                        <span className="text-xs text-white/40">Leading the change</span>
                    </div>
                    <button className="ml-auto w-12 h-12 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all flex items-center justify-center group-hover:rotate-45 duration-300">
                        <span className="material-symbols-outlined">arrow_outward</span>
                    </button>
                </div>

                {/* Decorative blobs inside card */}
                <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none"></div>
            </div>
        </div>

        {/* Right Card: Visual */}
        <div className="w-full lg:w-1/2 relative min-h-[400px] lg:min-h-auto rounded-[2rem] overflow-hidden bg-black/20 border border-white/5 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/40 via-purple-900/20 to-black z-0"></div>
            
            <div className="relative w-full h-full overflow-hidden flex items-center justify-center">
                {/* Abstract shape pulse */}
                <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full border border-white/20 animate-pulse-slow backdrop-blur-sm"></div>
                
                {/* Floating Glass Card in center */}
                <div className="relative w-64 h-80 rounded-2xl glass-panel rotate-[-12deg] z-10 flex flex-col items-center justify-center border border-white/20 backdrop-blur-md shadow-2xl animate-float">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-white to-gray-400 mb-4 shadow-inner"></div>
                    <div className="h-2 w-32 bg-white/20 rounded-full mb-2"></div>
                    <div className="h-2 w-20 bg-white/10 rounded-full"></div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute bottom-1/4 right-1/4 w-40 h-40 rounded-full border-[12px] border-white/10 rotate-[45deg] blur-[2px]"></div>
                <div className="absolute top-20 right-20 w-4 h-4 rounded-full bg-blue-400 blur-[2px] shadow-[0_0_10px_#60a5fa]"></div>
                <div className="absolute bottom-32 left-10 w-3 h-3 rounded-full bg-purple-400 blur-[1px] shadow-[0_0_10px_#a855f7]"></div>
                
                {/* Background Image Overlay */}
                <div className="absolute inset-0 z-0 opacity-60 mix-blend-overlay" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBxFtL_sgncxPu2u_kg9EzaSSiAsDJYCZUq9HWaAzPXRtLgFGCQMELiDnAQHBAv_DcNwAlHmQaTqGf4Lid2yikqXkCCA0iOKGKvrZWqsrQBVRJinyxqekWiZzFRcgMKO34deRuV5sSUukNqVkxq-EbuEXcML_LWb-eXWlgDRrO8g7V-2tl_4weCiNLtK6uBbrQ5ma6qpufNksTuaAiMaMxz_aoAzDTdSYTc6hQvw9qpFwIKrpQgHUaMhgO79sBO00m4egXwnZcPiSc')", backgroundSize: 'cover', backgroundPosition: 'center'}}></div>
            </div>

            <div className="absolute bottom-8 right-8 text-right z-20">
                <p className="text-4xl font-bold text-white/10 select-none">EST. 2026</p>
            </div>
        </div>
      </div>

      {/* Footer Diamonds */}
      <div className="w-full flex justify-center gap-12 py-16 text-primary/30 mt-auto">
         {[1,2,3,4,5].map(i => (
             <a key={i} href="#" className="hover:text-primary transition-colors hover:scale-110 duration-300 transform">
                 <span className="material-symbols-outlined text-2xl">diamond</span>
             </a>
         ))}
      </div>
    </div>
  );
};

export default About;