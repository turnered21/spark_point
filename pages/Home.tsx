import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="w-full mesh-bg-home min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="relative flex-1 flex flex-col justify-center items-center py-20 px-4 sm:px-10 overflow-hidden">
        {/* Ambient Wavy Decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] h-[150vw] opacity-30 pointer-events-none rounded-full border-[100px] border-primary/20 blur-[100px]"></div>
        
        <div className="max-w-[1280px] w-full flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20 relative z-10">
            {/* Glass Card */}
            <div className="glass-panel w-full lg:max-w-[700px] min-h-[400px] rounded-xl flex flex-col justify-center items-center text-center p-8 sm:p-12 lg:p-16 relative overflow-hidden group hover:border-white/20 transition-all duration-500">
                {/* Inner glow effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
                    Experience the Future
                </h1>
                <p className="text-lg text-white/80 leading-relaxed max-w-lg mb-8">
                    Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
                <div className="flex gap-4">
                    <button className="h-12 px-8 rounded-full bg-white text-black font-bold hover:scale-105 transition-transform">
                        Explore
                    </button>
                    <button className="h-12 px-8 rounded-full border border-white/20 hover:bg-white/10 font-bold transition-colors">
                        Learn More
                    </button>
                </div>
            </div>

            {/* 3D Image */}
            <div className="w-full lg:w-auto flex justify-center">
                <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px]">
                    <div className="absolute inset-0 bg-primary/20 blur-[60px] rounded-full"></div>
                    <div className="relative w-full h-full bg-center bg-contain bg-no-repeat animate-pulse-slow" 
                         style={{ 
                             backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBxFtL_sgncxPu2u_kg9EzaSSiAsDJYCZUq9HWaAzPXRtLgFGCQMELiDnAQHBAv_DcNwAlHmQaTqGf4Lid2yikqXkCCA0iOKGKvrZWqsrQBVRJinyxqekWiZzFRcgMKO34deRuV5sSUukNqVkxq-EbuEXcML_LWb-eXWlgDRrO8g7V-2tl_4weCiNLtK6uBbrQ5ma6qpufNksTuaAiMaMxz_aoAzDTdSYTc6hQvw9qpFwIKrpQgHUaMhgO79sBO00m4egXwnZcPiSc')",
                             maskImage: 'radial-gradient(circle, black 60%, transparent 100%)',
                             WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 100%)'
                         }}
                    ></div>
                </div>
            </div>
        </div>
      </section>

      {/* Description Section */}
      <section className="relative py-24 w-full bg-black/20">
        {/* Halftone Pattern */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none"
             style={{
                 backgroundImage: 'radial-gradient(rgba(255,255,255,0.1) 2px, transparent 2px)',
                 backgroundSize: '20px 20px',
                 maskImage: 'radial-gradient(circle at center, black, transparent)',
                 WebkitMaskImage: 'radial-gradient(circle at center, black, transparent)'
             }}
        ></div>

        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 flex flex-col lg:flex-row gap-16 relative z-10">
            {/* Left Content */}
            <div className="flex-1 flex flex-col justify-center">
                <h2 className="text-[50px] sm:text-[80px] font-black leading-[0.9] tracking-tighter text-blue-900/80 mb-8 mix-blend-screen select-none">
                    DESCRIPTION
                </h2>
                <div className="glass-panel p-8 rounded-lg max-w-xl">
                    <p className="text-xl text-white/90 leading-relaxed">
                        Discover a new dimension of digital aesthetics with our futuristic glassmorphism interface. Frosted glass effects adding layers, vivid mesh gradients, and multi-layered visual hierarchy create an immersive brand experience.
                    </p>
                    <div className="h-1 w-20 bg-primary mt-6 rounded-full"></div>
                </div>
            </div>

            {/* Right Polaroid Stack */}
            <div className="flex-1 flex items-center justify-center lg:justify-end min-h-[400px]">
                <div className="relative w-full max-w-[400px] aspect-square">
                    {/* Image 1 */}
                    <div className="polaroid absolute top-0 left-0 w-64 h-72 rotate-[-6deg] z-10">
                        <div className="w-full h-full bg-cover bg-center bg-gray-200" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwLB5NbBPdR_zV00Xjek3qse4CBERtIBE3LanyMmZLHIjytDMeyYWZZMHc2vlg7iWvX1xBFL_Hd4VqDMvdLah4RohrSuubOFoE79yXVMeFJF-UMPTnkRRW0o0kcULCCDr3CPBPMrJUUYrd_RKfy8ohCeew-C5Uf-r7we5qr-xJbx_6KbMZTKxNG-J0ZpK5ZrbhAkiaPQTp-90axJx8_RFC13r_3FtKGrbXNBtko9DuuZHlsmXS2nClbhiSwoeEU0H3nZxr1fhdCZQ')"}}></div>
                    </div>
                    {/* Image 2 */}
                    <div className="polaroid absolute top-10 right-0 w-64 h-72 rotate-[3deg] z-20">
                        <div className="w-full h-full bg-cover bg-center bg-gray-200" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAHRMHt0KVkks6ct7nMygJ70dna6iJE9rkPkTXuv0IFu2aGiskf3Ax9iKbLDcd2WhQ8cmRXzqFffzr1CvouwI4MAOxO-GjOFD6DpEBtjXbay12_uD9xCHF_IGXFEve9ACqloWlZgbX0xDIQN6jmJC4rVXVzexHPIho3y3R7QyRdebZ8prQijejqrS76YR7pUacZvGXooKOcMOYkz0TNhgantt4v_Pbt9ZkkvD-OjSKHegzooK2y0KXuAmYI-Cp9lMw00Foy7ayN8MQ')"}}></div>
                    </div>
                    {/* Image 3 */}
                    <div className="polaroid absolute bottom-0 left-10 w-64 h-72 rotate-[-2deg] z-30">
                        <div className="w-full h-full bg-cover bg-center bg-gray-200" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCbNPHy0DAOJcCIZiBhp-Mb4w9O1NKQOkuwa5AGF6Ws6itFwhvDl3PoxDOmDXj97ofNvMthiwwMGmGZZxggn5Gljx09Ny4sSQLVAmVAerZ6kDSRN0WsKaB5LaZDnZKUUP6qtQ1pBxmKkNkjkmNigL6BbHAhJqLHCi62u7zmW0rI9oxYZ1B4ndAXi4OSAipUItgqP3IxjNHJYKHO9pmD5-uGV6wcaWC_seVDtb3QH1sRkjag-jOT67YRCMNONgMXSXGtvkacarXNlF4')"}}></div>
                    </div>
                </div>
            </div>
        </div>

        {/* Diamond Divider */}
        <div className="w-full flex justify-center gap-8 py-20 text-primary/40">
            {[1, 2, 3, 4, 5].map((i) => (
                <span key={i} className="material-symbols-outlined text-3xl select-none">diamond</span>
            ))}
        </div>
      </section>
    </div>
  );
};

export default Home;